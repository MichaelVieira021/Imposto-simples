import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Route from "./enum";
import { AppStackParamList } from "./types";
import Home from "../screens/Home";

const Stack = createNativeStackNavigator<AppStackParamList>();

const AppStack = () => {
    return (
        <Stack.Navigator
            initialRouteName={Route.Home}
            screenOptions={{
                headerShown: false,
                animation: "ios_from_right",
            }}>
            <Stack.Screen name={Route.Home} component={Home} />
        </Stack.Navigator>
    );
};

export default AppStack;
