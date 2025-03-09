import { NavigationContainer } from "@react-navigation/native";
import AuthStack from "./AuthStack.routes";

const Routes = () => {

    return (
        <NavigationContainer>
            <AuthStack/>
        </NavigationContainer>
    )
}

export default Routes;