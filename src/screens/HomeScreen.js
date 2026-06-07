import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Text,
  TouchableOpacity,
  View
} from "react-native";

import { MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

import db from "../database/database";
import { notifyMachine } from "../services/notifications";

// 🎨 CORES PADRÃO
const COLORS = {
  background: "#f4f6f8",
  card: "#ffffff",
  primary: "#111",
  success: "#28a745",
  warning: "#ff9800",
  danger: "#dc3545",
  blue: "#007AFF",
  text: "#333",
  subtitle: "#666"
};

export default function HomeScreen({ navigation }) {
  const [machines, setMachines] = useState([]);

  // 🔄 CARREGAR DADOS
  const loadMachines = () => {
    try {
      const result = db.getAllSync(`
        SELECT m.*,
          (SELECT data FROM history h
           WHERE h.machine_id = m.id AND h.tipo = 'limpeza'
           ORDER BY h.id DESC LIMIT 1) AS ultima_limpeza,

          (SELECT data FROM history h
           WHERE h.machine_id = m.id AND h.tipo = 'lubrificacao'
           ORDER BY h.id DESC LIMIT 1) AS ultima_lubrificacao

        FROM machines m
      `);

      setMachines(result);

      // 🔔 NOTIFICA SE ATRASADO
      result.forEach((m) => {
        if (isAtrasada(m.ultima_limpeza)) {
          notifyMachine(m.name);
        }
      });

    } catch (error) {
      console.log("Erro ao carregar:", error);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadMachines);
    return unsubscribe;
  }, [navigation]);

  // ✅ REGISTRAR MANUTENÇÃO
  const handleAction = (id, tipo) => {
    const agora = new Date();

    const dataHora =
      agora.toLocaleDateString("pt-BR") +
      " " +
      agora.toLocaleTimeString("pt-BR");

    try {
      db.runSync(
        "INSERT INTO history (machine_id, tipo, data) VALUES (?, ?, ?)",
        [id, tipo, dataHora]
      );

      Alert.alert("✅ Sucesso", `${tipo} registrada`);
      loadMachines();
    } catch (error) {
      console.log(error);
    }
  };

  // 🗑 DELETE
  const deleteMachine = (id) => {
    db.runSync("DELETE FROM machines WHERE id = ?", [id]);
    loadMachines();
  };

  const confirmDelete = (id) => {
    Alert.alert("Excluir", "Deseja excluir?", [
      { text: "Cancelar" },
      { text: "Sim", onPress: () => deleteMachine(id) }
    ]);
  };

  // 🔴 ATRASO
  const isAtrasada = (data) => {
    if (!data) return true;

    const hoje = new Date();
    const [d, m, a] = data.split(" ")[0].split("/");
    const ultima = new Date(`${a}-${m}-${d}`);

    const dias = (hoje - ultima) / (1000 * 60 * 60 * 24);

    return dias > 3;
  };

  // 🚪 LOGOUT
  const handleLogout = async () => {
    await AsyncStorage.removeItem("userLogged");
    navigation.replace("Login");
  };

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: COLORS.background }}>

      <Text style={{ fontSize: 24, fontWeight: "bold" }}>
        Minhas Máquinas 💈
      </Text>

      {/* LISTA */}
      <FlatList
        data={machines}
        keyExtractor={(item) => item.id.toString()}

        renderItem={({ item }) => (
          <View style={{
            backgroundColor: COLORS.card,
            borderRadius: 16,
            padding: 15,
            marginTop: 15,
            elevation: 4
          }}>

            <Text style={{ fontSize: 20, fontWeight: "bold" }}>
              {item.name}
            </Text>

            <Text style={{ color: COLORS.subtitle }}>
              {item.marca} • {item.modelo}
            </Text>

            {/* STATUS */}
            <View style={{ marginTop: 10 }}>
              <Text style={{
                color: isAtrasada(item.ultima_limpeza)
                  ? COLORS.danger
                  : COLORS.text
              }}>
                🧼 Limpeza: {item.ultima_limpeza || "Nunca"}
              </Text>

              <Text style={{
                color: isAtrasada(item.ultima_lubrificacao)
                  ? COLORS.danger
                  : COLORS.text
              }}>
                🛢 Lubrificação: {item.ultima_lubrificacao || "Nunca"}
              </Text>
            </View>

            {/* BOTÕES */}
            <View style={{
              flexDirection: "row",
              marginTop: 15,
              justifyContent: "space-between"
            }}>

              <TouchableOpacity
                onPress={() => handleAction(item.id, "limpeza")}
                style={{
                  flex: 1,
                  backgroundColor: COLORS.success,
                  padding: 10,
                  borderRadius: 10,
                  flexDirection: "row",
                  justifyContent: "center",
                  marginRight: 5
                }}
              >
                <MaterialIcons name="cleaning-services" size={20} color="#fff" />
                <Text style={{ color: "#fff", marginLeft: 5 }}>Limpar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => handleAction(item.id, "lubrificacao")}
                style={{
                  flex: 1,
                  backgroundColor: COLORS.warning,
                  padding: 10,
                  borderRadius: 10,
                  flexDirection: "row",
                  justifyContent: "center",
                  marginLeft: 5
                }}
              >
                <MaterialIcons name="build" size={20} color="#fff" />
                <Text style={{ color: "#fff", marginLeft: 5 }}>Lubrificar</Text>
              </TouchableOpacity>

            </View>

            {/* AÇÕES */}
            <View style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 10
            }}>

              <TouchableOpacity
                onPress={() =>
                  navigation.navigate("EditMachine", { machine: item })
                }
                style={{ flexDirection: "row" }}
              >
                <MaterialIcons name="edit" size={18} color={COLORS.blue} />
                <Text style={{ color: COLORS.blue }}> Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => confirmDelete(item.id)}
                style={{ flexDirection: "row" }}
              >
                <MaterialIcons name="delete" size={18} color={COLORS.danger} />
                <Text style={{ color: COLORS.danger }}> Excluir</Text>
              </TouchableOpacity>

            </View>
          </View>
        )}
      />

      {/* AÇÕES GERAIS */}
      <TouchableOpacity
        onPress={() => navigation.navigate("AddMachine")}
        style={{
          marginTop: 20,
          backgroundColor: COLORS.primary,
          padding: 15,
          borderRadius: 12
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center", fontWeight: "bold" }}>
          + Cadastrar Máquina
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("History")}
        style={{
          marginTop: 10,
          backgroundColor: COLORS.blue,
          padding: 15,
          borderRadius: 12
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center", fontWeight: "bold" }}>
          Ver Histórico
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleLogout}
        style={{
          marginTop: 10,
          backgroundColor: COLORS.danger,
          padding: 15,
          borderRadius: 12
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center", fontWeight: "bold" }}>
          Sair
        </Text>
      </TouchableOpacity>

    </View>
  );
}