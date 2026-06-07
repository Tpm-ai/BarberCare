import { useEffect } from "react";
import { createTables } from "./src/database/database";
import AppNavigator from "./src/navigator/AppNavigator";

export default function App() {
  useEffect(() => {
    createTables();
  }, []);

  return <AppNavigator />;
}