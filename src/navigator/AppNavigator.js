import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// 📱 TELAS
import AddMachineScreen from "../screens/AddMachineScreen";
import EditMachineScreen from "../screens/EditMachineScreen";
import HistoryScreen from "../screens/HistoryScreen";
import HomeScreen from "../screens/HomeScreen";
import LoginScreen from "../screens/LoginScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: {
            backgroundColor: "#111",
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
        }}
      >
        {/* LOGIN */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{
            headerShown: false,
          }}
        />

        {/* HOME */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: "BarberCare 💈",
            headerBackVisible: false,
          }}
        />

        {/* CADASTRAR MÁQUINA */}
        <Stack.Screen
          name="AddMachine"
          component={AddMachineScreen}
          options={{
            title: "Cadastrar Máquina",
          }}
        />

        {/* EDITAR MÁQUINA ✅ */}
        <Stack.Screen
          name="EditMachine"
          component={EditMachineScreen}
          options={{
            title: "Editar Máquina",
          }}
        />

        {/* HISTÓRICO */}
        <Stack.Screen
          name="History"
          component={HistoryScreen}
          options={{
            title: "Histórico",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}