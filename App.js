import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import { useState, useEffect } from 'react';
import { TextInput } from 'react-native-web';

export default function App() {
  const [screen, setScreen] = useState('stocks');
  const [stocks, setStocks] = useState([
    { id: 1, name: 'AAPL', value: 100, change: 0 },
    { id: 2, name: 'GOOG', value: 120, change: 0 },
    { id: 3, name: 'TSLA', value: 80, change: 0 }
  ]);
  const sortedStocks = [...stocks].sort((a, b) => b.value - a.value);
  const topStock = sortedStocks[0];
  const [names, setNames] = useState([]);
  const [history, setHistory] = useState([]);
  const [count, setCount] = useState('5');
  const firstNames = ['John', 'Jane', 'Joe', 'Dave', 'Bob', 'Chris', 'Taylor','Eve', 'Alice', 'Adam']
  const lastNames = ['Smith', 'Lee', 'Brown', 'King', 'Johnson', 'Williams', 'Stark', 'Richards', 'Gonzales', 'Murphy']
  const [pumps, setPumps] = useState([
    { id: 1, value: 50, direction: 1, total: 0, active: true },
    { id: 2, value: 30, direction: 1, total: 0, active: true }
  ]);
  const avgStock = stocks.reduce((sum, s) => sum + s.value, 0) / stocks.length;
  const topStockName = stocks.reduce((max, s) => s.value > max.value ? s : max).name;
  const totalPumpOutput = pumps.reduce((sum, p) => sum + p.total, 0);
  const activePumps = pumps.filter(p => p.active).length;

  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prev =>
        prev.map(stock => {
          const change = Math.floor(Math.random() * 21) - 10;
          let newValue = Math.max(0, Math.min(200, stock.value + change));
          return { ...stock, value: newValue, change };
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const generateNames= () => {
    const results = new Set();
    const num = parseInt(count) || 0;
    while (results.size < num) {
      const first = firstNames[Math.floor(Math.random() * firstNames.length)];
      const last = lastNames[Math.floor(Math.random() * lastNames.length)];
      results.add(`${first} ${last}`);
    }
    const newNames = Array.from(results);
    setNames(newNames);
    setHistory(prev => [...prev, newNames]);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setPumps(prev =>
        prev.map(pump => {
          if (!pump.active) return pump;
          let newValue = pump.value + pump.direction * 5;
          let newDirection = pump.direction;
          if (newValue >= 100) newDirection = -1;
          if (newValue <= 0) newDirection = 1;
          return {
            ...pump,
            value: newValue,
            direction: newDirection,
            total: pump.total + Math.abs(newValue)
          };
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const togglePump = (id) => {
    setPumps(prev =>
      prev.map(p =>
        p.id === id ? { ...p, active: !p.active } : p
      )
    );
  };

  return (
    <View style={styles.container}>
      <Text>Lab 05</Text>
      <Button title="Stocks" onPress={() => setScreen('stocks')} />
      <Button title="Names" onPress={() => setScreen('names')} />
      <Button title="Oil" onPress={() => setScreen('oil')} />
      <Button title="Dashboard" onPress={() => setScreen('dashboard')} />

      {screen === 'stocks' && (
        <View>
          <Text>Stock Ticker</Text>
          {sortedStocks.map(stock => (
            <View key={stock.id}>
              <Text style={{
                fontWeight: stock.id === topStock.id ? 'bold' : 'normal',
                color: stock.id === topStock.id ? 'green' : 'black'
              }}>
                {stock.name}: {stock.value} ({stock.change > 0 ? '+' : ''}{stock.change})
              </Text>
              <View style={{
                height: 10,
                backgroundColor: stock.id === topStock.id ? 'green' : 'gray',
                width: `${(stock.value / 200) * 100}%`
              }} />
            </View>
          ))}
        </View>
      )}
      {screen === 'names' && (
        <View>
          <Text>Name Generator</Text>
          <TextInput
            placeholder="Enter number"
            value={count}
            onChangeText={setCount}
            keyboardType="numeric"
            style={{ borderWidth: 1, marginVertical: 10 }}
          />
          <Button title="Generate Names" onPress={generateNames} />
          <Text>Current:</Text>
          {names.map((name, i) => (
            <Text key={i}>{name}</Text>
          ))}
          <Text>History:</Text>
          {history.map((set, i) => (
            <View key={i}>
              {set.map((name, j) => <Text key={j}>- {name}</Text>)}
            </View>
          ))}
        </View>
      )}
      {screen === 'oil' && (
        <View>
          <Text>Oil Monitor</Text>
          {pumps.map(pump => (
            <View key={pump.id}>
              <Text>Pump {pump.id}</Text>
              <Text>Value: {pump.value}</Text>
              <Text>Total: {pump.total}</Text>
              {pump.value > 90 && <Text style={{ color: 'red' }}>High!</Text>}
              {pump.value < 10 && <Text style={{ color: 'blue' }}>Low!</Text>}
              <Button
                title={pump.active ? "Turn Off" : "Turn On"}
                onPress={() => togglePump(pump.id)}
              />
            </View>
          ))}
        </View>
      )}
      {screen === 'dashboard' && (
        <View>
          <Text>Dashboard</Text>
          <Text>Total Stocks: {stocks.length}</Text>
          <Text>Avg Stock: {avgStock.toFixed(2)}</Text>
          <Text>Top Stock: {topStockName}</Text>
          <Text>Total Pump Output: {totalPumpOutput}</Text>
          <Text>Active Pumps: {activePumps}</Text>
        </View>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
