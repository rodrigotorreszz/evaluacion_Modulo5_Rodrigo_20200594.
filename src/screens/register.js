import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from "react-native";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../config/firebase";

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!name || !age || !specialty || !email || !password) {
      Alert.alert("⚠️ Campos incompletos", "Por favor completa todos los campos");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Contraseña muy corta", "Debe tener al menos 6 caracteres");
      return;
    }

    if (!email.includes("@")) {
      Alert.alert("Correo inválido", "Introduce un correo válido");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await updateProfile(user, { displayName: name });

      await setDoc(doc(db, "users", user.uid), {
        name,
        age: Number(age),
        specialty,
        email,
        createdAt: new Date()
      });

      Alert.alert("✅ Registro exitoso", "Ya puedes iniciar sesión");
      navigation.replace("Login");
    } catch (error) {
      console.error(error);
      Alert.alert("Error en el registro", error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Registrate</Text>

      <TextInput style={styles.input} placeholder="Nombre" placeholderTextColor="#555" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Edad" placeholderTextColor="#555" value={age} onChangeText={setAge} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Especialidad" placeholderTextColor="#555" value={specialty} onChangeText={setSpecialty} />
      <TextInput style={styles.input} placeholder="Correo electrónico" placeholderTextColor="#555" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Contraseña" placeholderTextColor="#555" value={password} onChangeText={setPassword} secureTextEntry />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Registrarse</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={styles.link}>¿Ya tienes cuenta? Inicia sesión</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    padding: 20, 
    backgroundColor: "#7FFF00" // verde brat
  },
  title: { 
    fontSize: 36, 
    fontWeight: "bold", 
    marginBottom: 25, 
    color: "#000", 
    fontFamily: "BratFont" 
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
    fontFamily: "BratFont"
  },
  button: { 
    backgroundColor: "#000", 
    padding: 15, 
    borderRadius: 10, 
    width: "100%", 
    alignItems: "center", 
    marginTop: 10 
  },
  buttonText: { 
    color: "#7FFF00", 
    fontSize: 18, 
    fontWeight: "bold",
    fontFamily: "BratFont"
  },
  link: { 
    marginTop: 15, 
    color: "#000", 
    fontSize: 14,
    fontFamily: "BratFont"
  }
});
