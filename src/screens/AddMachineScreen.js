import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import db from "../database/database";

export default function AddMachineScreen({ navigation }) {
  const [name, setName] = useState("");
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");

  const handleSave = () => {
    if (!name) {
      alert("Digite um nome");
      return;
    }

    db.runSync(
      "INSERT INTO machines (name, marca, modelo) VALUES (?, ?, ?)",
      [name, marca, modelo]
    );

    alert("Máquina cadastrada ✅");
    navigation.goBack();
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Nome"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <TextInput
        placeholder="Marca"
        value={marca}
        onChangeText={setMarca}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <TextInput
        placeholder="Modelo"
        value={modelo}
        onChangeText={setModelo}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <TouchableOpacity
        onPress={handleSave}
        style={{ backgroundColor: "#000", padding: 15 }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Salvar
        </Text>
      </TouchableOpacity>
    </View>
  );
}