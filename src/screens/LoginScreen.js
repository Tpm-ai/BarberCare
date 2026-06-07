import { useEffect, useState } from "react";
import {
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import db from "../database/database";

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // ✅ Verifica se já está logado
  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    const isLogged = await AsyncStorage.getItem("userLogged");

    if (isLogged === "true") {
      navigation.replace("Home");
    }
  };

  // ✅ Cadastro de usuário
  const handleRegister = () => {
    if (!username || !password) {
      Alert.alert("Erro", "Preencha todos os campos");
      return;
    }

    try {
      db.runSync(
        "INSERT INTO users (username, password) VALUES (?, ?)",
        [username, password]
      );

      Alert.alert("Sucesso", "Usuário cadastrado ✅");
      setUsername("");
      setPassword("");
    } catch (error) {
      console.log("Erro ao cadastrar:", error);
    }
  };

  // ✅ Login com persistência
  const handleLogin = async () => {
    try {
      const result = db.getAllSync(
        "SELECT * FROM users WHERE username = ? AND password = ?",
        [username, password]
      );

      if (result.length > 0) {
        // 💾 salva login
        await AsyncStorage.setItem("userLogged", "true");

        navigation.replace("Home");
      } else {
        Alert.alert("Erro", "Usuário ou senha inválidos");
      }
    } catch (error) {
      console.log("Erro no login:", error);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "#f4f6f8"
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: 20
        }}
      >
        BarberCare 💈
      </Text>

      {/* INPUT USUÁRIO */}
      <TextInput
        placeholder="Usuário"
        value={username}
        onChangeText={setUsername}
        style={{
          borderWidth: 1,
          borderRadius: 8,
          padding: 10,
          marginBottom: 10,
          backgroundColor: "#fff"
        }}
      />

      {/* INPUT SENHA */}
      <TextInput
        placeholder="Senha"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{
          borderWidth: 1,
          borderRadius: 8,
          padding: 10,
          marginBottom: 20,
          backgroundColor: "#fff"
        }}
      />

      {/* BOTÃO LOGIN */}
      <TouchableOpacity
        onPress={handleLogin}
        style={{
          backgroundColor: "#000",
          padding: 15,
          borderRadius: 10,
          marginBottom: 10
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Entrar
        </Text>
      </TouchableOpacity>

      {/* BOTÃO CADASTRO */}
      <TouchableOpacity
        onPress={handleRegister}
        style={{
          backgroundColor: "#007AFF",
          padding: 15,
          borderRadius: 10
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Criar Conta
        </Text>
      </TouchableOpacity>

    </View>
  );
}