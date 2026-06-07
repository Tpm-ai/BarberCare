import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import db from "../database/database";

export default function EditMachineScreen({ route, navigation }) {
  const { machine } = route.params;

  const [name, setName] = useState(machine.name);
  const [marca, setMarca] = useState(machine.marca);
  const [modelo, setModelo] = useState(machine.modelo);

  const handleUpdate = () => {
    try {
      db.runSync(
        "UPDATE machines SET name = ?, marca = ?, modelo = ? WHERE id = ?",
        [name, marca, modelo, machine.id]
      );

      alert("Máquina atualizada ✅");
      navigation.goBack();
    } catch (error) {
      console.log("Erro ao atualizar:", error);
    }
  };

  return (
    <View style={{ padding: 20 }}>

      <TextInput
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
        placeholder="Nome"
      />

      <TextInput
        value={marca}
        onChangeText={setMarca}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
        placeholder="Marca"
      />

      <TextInput
        value={modelo}
        onChangeText={setModelo}
        style={{ borderWidth: 1, marginBottom: 20, padding: 10 }}
        placeholder="Modelo"
      />

      <TouchableOpacity
        onPress={handleUpdate}
        style={{ backgroundColor: "#007AFF", padding: 15 }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Salvar alterações
        </Text>
      </TouchableOpacity>

    </View>
  );
}
``