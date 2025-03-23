import { StatusBar } from "react-native";
import Routes from "./routes";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const App = () => {

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="dark-content" />
        <Routes />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
export default App;
