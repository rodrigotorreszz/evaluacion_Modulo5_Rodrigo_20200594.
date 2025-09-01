import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Modal, TextInput, ScrollView } from "react-native";
import { auth, db } from "../config/firebase";
import { signOut, updateProfile, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";

export default function HomeScreen({ navigation }) {
  const [userData, setUserData] = useState({ name: "Usuario", age: "", specialty: "" });
  const [editData, setEditData] = useState({ ...userData });
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userDocRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(userDocRef);
        const firestoreData = docSnap.exists() ? docSnap.data() : { age: "", specialty: "" };

        const currentData = {
          name: user.displayName || "",
          age: firestoreData.age || "",
          specialty: firestoreData.specialty || "",
        };

        setUserData(currentData);
        setEditData(currentData);
      } else {
        navigation.replace("Login");
      }
    });

    return unsubscribe;
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigation.replace("Login");
  };

  const openModal = () => {
    setEditData(userData);
    setModalVisible(true);
  };

  const handleSave = async () => {
    try {
      const user = auth.currentUser;
      if (!user) return;

      await updateProfile(user, { displayName: editData.name });

      const userDocRef = doc(db, "users", user.uid);
      await setDoc(userDocRef, { age: editData.age, specialty: editData.specialty }, { merge: true });

      setUserData(editData);
      setModalVisible(false);
      alert("Información actualizada correctamente");
    } catch (error) {
      console.error(error);
      alert("Error al actualizar la información: " + error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.text}>Bienvenido, {userData.name}</Text>

      <TouchableOpacity style={styles.button} onPress={openModal}>
        <Text style={styles.buttonText}>Editar Información</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Cerrar Sesión</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <ScrollView>
              <Text style={styles.label}>Nombre:</Text>
              <TextInput
                style={styles.input}
                value={editData.name}
                onChangeText={(text) => setEditData({ ...editData, name: text })}
              />

              <Text style={styles.label}>Edad:</Text>
              <TextInput
                style={styles.input}
                value={editData.age}
                onChangeText={(text) => setEditData({ ...editData, age: text })}
                keyboardType="numeric"
              />

              <Text style={styles.label}>Especialidad:</Text>
              <TextInput
                style={styles.input}
                value={editData.specialty}
                onChangeText={(text) => setEditData({ ...editData, specialty: text })}
              />

              <TouchableOpacity style={styles.button} onPress={handleSave}>
                <Text style={styles.buttonText}>Guardar</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => setModalVisible(false)}>
                <Text style={styles.buttonText}>Cancelar</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    padding: 20, 
    backgroundColor: "#7FFF00", // fondo verde brat
  },
  text: { 
    fontSize: 28, 
    marginBottom: 20, 
    textAlign: "center", 
    color: "#000", 
    fontFamily: "BratFont", 
  },
  button: { 
    backgroundColor: "#000", 
    padding: 14, 
    borderRadius: 10, 
    width: 220, 
    alignItems: "center", 
    marginBottom: 15,
  },
  buttonText: { 
    color: "#7FFF00", 
    fontWeight: "bold", 
    fontSize: 16, 
    fontFamily: "BratFont",
  },
  modalContainer: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    backgroundColor: "rgba(0,0,0,0.5)" 
  },
  modalContent: { 
    width: "90%", 
    backgroundColor: "#fff", 
    padding: 20, 
    borderRadius: 12, 
    borderWidth: 2,
    borderColor: "#000"
  },
  label: { 
    fontSize: 18, 
    color: "#000", 
    marginTop: 10, 
    fontFamily: "BratFont"
  },
  input: { 
    borderWidth: 2, 
    borderColor: "#000", 
    padding: 12, 
    marginVertical: 10, 
    borderRadius: 8, 
    backgroundColor: "#fff", 
    color: "#000",
    fontFamily: "BratFont"
  },
  cancelButton: { 
    backgroundColor: "#333", 
  },
});
