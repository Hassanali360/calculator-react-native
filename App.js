import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';

export default function App() {
  const [display, setDisplay] = useState('');

  const handlePress = (value) => {
    setDisplay(display + value);
  };

  const clearDisplay = () => {
    setDisplay('');
  };

  const calculateValue = () => {
    try {
      const result = eval(display);
      setDisplay(result.toString());
    } catch {
      setDisplay('Error');
    }
  };

  const Button = ({ title, onPress, style }) => (
    <TouchableOpacity onPress={onPress} style={[styles.btn, style]}>
      <Text style={styles.btnText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.wrapper}>
      
      <Text style={styles.heading}>Calculator</Text>

      <TextInput
        value={display}
        style={styles.display}
        editable={false}
      />

      {/* Row 1 */}
      <View style={styles.row}>
        <Button title="7" onPress={() => handlePress('7')} />
        <Button title="8" onPress={() => handlePress('8')} />
        <Button title="9" onPress={() => handlePress('9')} />
        <Button title="+" onPress={() => handlePress('+')} style={styles.operator}/>
      </View>

      {/* Row 2 */}
      <View style={styles.row}>
        <Button title="4" onPress={() => handlePress('4')} />
        <Button title="5" onPress={() => handlePress('5')} />
        <Button title="6" onPress={() => handlePress('6')} />
        <Button title="-" onPress={() => handlePress('-')} style={styles.operator}/>
      </View>

      {/* Row 3 */}
      <View style={styles.row}>
        <Button title="1" onPress={() => handlePress('1')} />
        <Button title="2" onPress={() => handlePress('2')} />
        <Button title="3" onPress={() => handlePress('3')} />
        <Button title="×" onPress={() => handlePress('*')} style={styles.operator}/>
      </View>

      {/* Row 4 */}
      <View style={styles.row}>
        <Button title="C" onPress={clearDisplay} style={styles.clear}/>
        <Button title="0" onPress={() => handlePress('0')} />
        <Button title="." onPress={() => handlePress('.')} />
        <Button title="÷" onPress={() => handlePress('/')} style={styles.operator}/>
      </View>

      {/* Equals */}
      <View style={styles.row}>
        <Button title="=" onPress={calculateValue} style={styles.equal}/>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f2f2f2',
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },

  display: {
    width: '100%',
    height: 100,
    backgroundColor: 'white',
    borderRadius: 12,
    textAlign: 'right',
    fontSize: 30,
    padding: 15,
    marginBottom: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  btn: {
    flex: 1,
    height: 70,
    marginHorizontal: 5,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    elevation: 2,
  },

  btnText: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  operator: {
    backgroundColor: '#ff9500',
  },

  clear: {
    backgroundColor: '#ff3b30',
  },

  equal: {
    backgroundColor: 'black',
    flex: 1,
  },
});