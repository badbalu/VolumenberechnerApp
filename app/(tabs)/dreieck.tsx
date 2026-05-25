import { Link } from "expo-router";
import {useState} from 'react';
import { Text, View, StyleSheet, Image, TextInput, Button, Keyboard, TouchableOpacity } from "react-native";
import { FullWindowOverlay } from "react-native-screens";

export default function index() {
    const [a, setA] = useState("");
    const [b, setB] = useState("");
    const [c, setC] = useState("");
    const [result, setResult] = useState(null);

    const berechnen = () => {
        const numA = Number(a);
        const numB = Number(b);
        const numC = Number(c);

        const numD = Number(0.5 * (numA * numB) * numC);
        const numE = Number(numD).toFixed(2);

        setResult(numE);

        setA("");
        setB("");
        setC("");

        Keyboard.dismiss();
    };


  return (
    <View style={styles.container}>
      <Text style={styles.text}>Volumen - Dreieck</Text>
      <TextInput keyboardType="numeric" placeholder="Länge" value={a} onChangeText={setA} style={styles.Input}></TextInput>
      <TextInput keyboardType="numeric" placeholder="Breite" value={b} onChangeText={setB} style={styles.Input}></TextInput>
      <TextInput keyboardType="numeric" placeholder="Höhe" value={c} onChangeText={setC} style={styles.Input}></TextInput>
      <TouchableOpacity onPress={berechnen} style={styles.Button} >
        <Text style={styles.ButtonText}>Berechnen</Text>
      </TouchableOpacity>

      {result !== null && (
        <Text style={styles.Ergebnis}>Ergebnis: {result} cm³</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgb(3, 0, 180)',
    padding: '10%',
    alignItems: 'center',
  },
  text: {
    color: 'rgb(255, 187, 0)',
    fontSize: 50,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  Input: {
    borderWidth: 1, 
    padding: 10,
    margin: '2%',
    width: '80%',
    backgroundColor: 'rgb(167, 167, 159)',
    borderRadius: 5,
    color: 'rgb(255, 187, 0)'
  },
  Ergebnis: {
    fontWeight: 'bold',
    fontSize: 20,
    marginTop: '2%',
  },
  Button: {
    backgroundColor: 'orange',
    width: '40%',
    height: '4%',
    alignItems: 'center',
    marginTop: '20%',
    borderRadius: 5,
  },
  ButtonText: {
    fontSize: 20,
  },
})