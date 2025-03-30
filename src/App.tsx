import { StatusBar } from "react-native";
import Routes from "./routes";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { RegistrationProvider } from "./context/RegistrationContext";
import { AuthProvider } from "./context/AuthContext";

const App = () => {

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="light-content" />
          <RegistrationProvider>
            <AuthProvider>
              <Routes />
            </AuthProvider>
          </RegistrationProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
export default App;
