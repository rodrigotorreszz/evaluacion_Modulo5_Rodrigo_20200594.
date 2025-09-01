import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      Alert.alert("Inicio de sesión correcto");
      navigation.replace("Home");
    } catch (error) {
      console.error(error);
      Alert.alert("Error en login", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>login</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        placeholderTextColor="#555"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        placeholderTextColor="#555"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    padding: 20, 
    backgroundColor: "#7FFF00", // verde brat
  },
  title: { 
    fontSize: 40, 
    fontWeight: "bold", 
    marginBottom: 30, 
    color: "#000", 
    fontFamily: "BratFont", // tu fuente brat
  },
  input: { 
    width: "100%", 
    padding: 14, 
    borderWidth: 2, 
    borderColor: "#000", 
    borderRadius: 10, 
    backgroundColor: "#fff", 
    marginBottom: 15, 
    color: "#000", 
    fontSize: 16,
    fontFamily: "BratFont",
  },
  button: { 
    backgroundColor: "#000", 
    padding: 15, 
    borderRadius: 10, 
    width: "100%", 
    alignItems: "center",
  },
  buttonText: { 
    color: "#7FFF00", 
    fontSize: 18, 
    fontWeight: "bold",
    fontFamily: "BratFont",
  }
});
