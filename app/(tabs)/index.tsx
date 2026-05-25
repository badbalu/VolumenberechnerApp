import { Link } from "expo-router";
import { Text, View, StyleSheet, Image } from "react-native";

export default function index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Volumenberechner</Text>
      <View style={styles.container1}>
        <Text style={styles.text1}>Viereck</Text>
        <Link href='/viereck' style={styles.button}>Viereck</Link>
      </View>
      <View style={styles.container2}>
        <Text style={styles.text1}>Dreieck</Text>
        <Link href='/dreieck' style={styles.button}>Dreieck</Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgb(3, 0, 180)',
    padding: 10,
    paddingTop: '15%',
    alignItems: 'center',
  },
  text: {
    color: 'rgb(255, 187, 0)',
    fontSize: 40,
    fontWeight: 'bold',
  },
  container1: {
    backgroundColor: 'rgb(255, 187, 0)',
    width: '50%',
    height: '20%',
    borderRadius: 15,
    padding: '5%',
    alignItems: 'center',
  },
  text1: {
    color: 'rgb(3, 0, 180)',
    fontWeight: 'bold',
    fontSize: 20,
  },
  button: {
    backgroundColor: 'rgb(3, 0, 180)',
    padding: 10,
    borderRadius: 5,
    color: 'rgb(255, 187, 0)',
    fontWeight: 'bold',
    marginTop: '20%',
    width: '80%',
    textAlign: 'center',
  },
  container2: {
    backgroundColor: 'rgb(255, 187, 0)',
    width: '50%',
    height: '20%',
    borderRadius: 15,
    padding: '5%',
    alignItems: 'center',
    marginTop: '10%',
  },
})