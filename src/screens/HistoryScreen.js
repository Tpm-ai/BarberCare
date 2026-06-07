import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import db from "../database/database";

export default function HistoryScreen({ navigation }) {
  const [history, setHistory] = useState([]);

  const loadHistory = () => {
    try {
      const result = db.getAllSync(`
        SELECT history.id, history.tipo, history.data, machines.name
        FROM history
        INNER JOIN machines
        ON history.machine_id = machines.id
        ORDER BY history.id DESC
      `);

      setHistory(result);
    } catch (error) {
      console.log("Erro ao carregar histórico:", error);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      loadHistory();
    });

    return unsubscribe;
  }, [navigation]);

  return (
    <View style={{ flex: 1, padding: 20 }}>

      <Text style={{ fontSize: 24, fontWeight: "bold" }}>
        Histórico 📜
      </Text>

      <FlatList
        data={history}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <Text style={{ marginTop: 20 }}>
            Nenhum histórico registrado
          </Text>
        }
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: "#fff",
              padding: 15,
              borderRadius: 10,
              marginTop: 10,
            }}
          >
            <Text style={{ fontSize: 16 }}>
              💈 {item.name}
            </Text>

            <Text>
              {item.tipo === "limpeza" ? "🧼 Limpeza" : "🛢 Lubrificação"}
            </Text>

            <Text>{item.data}</Text>
          </View>
        )}
      />

    </View>
  );
}