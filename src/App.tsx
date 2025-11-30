import Routes from "./routes";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { RegistrationProvider } from "./context/RegistrationContext";
import { AuthProvider } from "./context/AuthContext";
import { StatusBar } from "react-native";

const App = () => {
    return (
        <SafeAreaProvider>
            <StatusBar barStyle="dark-content" />
            <RegistrationProvider>
                <AuthProvider>
                    <Routes />
                </AuthProvider>
            </RegistrationProvider>
        </SafeAreaProvider>
    );
};
export default App;
