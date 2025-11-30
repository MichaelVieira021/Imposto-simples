import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "../screens/Login";
import Route from "./enum";
import { AppStackParamAuthList } from "./types";
import Name from "../screens/Name";
import Email from "../screens/Email";
import Initial from "../screens/Initial";
import Status from "../screens/Status";
import Password from "../screens/Password";
import ConfirmSendCode from "../screens/ConfirmSendCode";
import CodeVerify from "../screens/CodeVerify";

const Stack = createNativeStackNavigator<AppStackParamAuthList>();

const AuthStack = () => {
    return (
        <Stack.Navigator
            initialRouteName={Route.Initial}
            screenOptions={{
                headerShown: false,
                animation: "ios_from_right",
            }}>
            <Stack.Screen name={Route.Login} component={Login} />
            <Stack.Screen name={Route.Name} component={Name} />
            <Stack.Screen name={Route.Email} component={Email} />
            <Stack.Screen name={Route.Password} component={Password} />
            <Stack.Screen name={Route.Status} component={Status} />
            <Stack.Screen name={Route.Initial} component={Initial} />
            <Stack.Screen
                name={Route.ConfirmSendCode}
                component={ConfirmSendCode}
            />
            <Stack.Screen name={Route.CodeVerify} component={CodeVerify} />
        </Stack.Navigator>
    );
};

export default AuthStack;
