import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image, Button } from "react-native";

//const favicon = require("./assets/favicon.png");
const favicon = "https://img.icons8.com/liquid-glass/48/linux-client.png"
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>cambio todo!</Text>
      <Image source={{uri:favicon}} style={styles.image} />
      <StatusBar style="light" />
      <Button title="Presiona!" onPress={()=>alert("Has presionando!")}/>
    </View>
  );
}

const styles = StyleSheet.create({
  text:{
    color:'#f9f9f9'
  },
  
  image: {
    width: 200,
    height: 200, 
    resizeMode:'stretch',
    marginEnd:'20px'
  },
  container: {
    flex: 1,
    backgroundColor: "#090909",
    alignItems: "center",
    justifyContent: "center",
  },
});
