import {Button, StyleSheet, Text, View, TextInput} from 'react-native';
import React,{useState} from 'react';
import styles from './styles/styles';

export default function App() {

  const [counter, setCounter] = useState(0);

  const increment = () =>{
    setCounter(prev => Number(prev) + 1)
  }
  const decrement = () =>{
    setCounter(prev => Number(prev) - 1)
  }

  const handleChange = (value) => {
    const num = value.replace(/[^0-9]/g, '');
    setCounter(num == '' ? 0 : Number(num));
  }
  
  return (
    <View style={styles.container}>

      <View style={styles.box}>      
        <Text style={styles.tittle}>Mi primer contador en React Native</Text>
      </View>

      <View style={styles.boxImage}>
        <TextInput 
        placeholder='Ingrese un numero' 
        keyboardType='numeric' 
        value={counter.toString()} 
        onChangeText={setCounter}
        />
        <Button title="Incrementar numero" onPress={increment}/>
        <Button title="Bajar numero" onPress={decrement}/>
      </View>

      <View style={styles.boxName}>
        <Text style={styles.textoClaro}>Miguel Fuentes Fanjul</Text>
      </View>

    </View>
  );
}