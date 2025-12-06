import { NavigationContainer } from "@react-navigation/native";
import { View, StyleSheet } from "react-native";
import AuthStack from "./AuthStack.routes";
import { useAuthContext } from "../hooks/useAppContext";
import AppStack from "./AppStack.routes";
import LoadingIcon from "../components/LoadingIcon";
import { LoadingColor, LoadingSize } from "../components/LoadingIcon/enum";
import Colors from "../styles/colors";

const Routes = () => {
    const { auth, isLoading } = useAuthContext();

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <LoadingIcon
                    color={LoadingColor.GREEN}
                    size={LoadingSize.LARGE}
                />
            </View>
        );
    }

    return (
        <NavigationContainer>
            {auth ? <AppStack /> : <AuthStack />}
        </NavigationContainer>
    );
};

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: Colors.white,
    },
});

export default Routes;
