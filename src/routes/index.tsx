import { NavigationContainer } from "@react-navigation/native";
import AuthStack from "./AuthStack.routes";
import { useAuthContext } from "../hooks/useAppContext";
import AppStack from "./AppStack.routes";

const Routes = () => {
    const { auth } = useAuthContext();
    return (
        <NavigationContainer>
            {auth ? <AppStack /> : <AuthStack />}
        </NavigationContainer>
    );
};

export default Routes;
