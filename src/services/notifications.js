import * as Notifications from "expo-notifications";

// ✅ pedir permissão
export async function requestPermission() {
  await Notifications.requestPermissionsAsync();
}

// ✅ notificação por máquina
export async function notifyMachine(name) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "⚠️ Manutenção necessária",
      body: `A máquina ${name} precisa de limpeza ou lubrificação!`,
    },
    trigger: null, // dispara na hora
  });
}