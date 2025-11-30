import Colors from "../../styles/colors";
import typescale from "../../styles/typescale";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: Colors.blackT30,
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
    container: {
        backgroundColor: Colors.white,
        borderRadius: 5,
        maxWidth: 400,
        padding: 30,
    },
    title: {
        color: Colors.black,
        ...typescale.font.regular20,
        marginBottom: 10,
    },
    containerMessage: {
        gap: 20,
        justifyContent: "center",
    },
    description: {
        ...typescale.font.regular14,
        color: Colors.blackT50,
        marginBottom: 20,
    },
});

export default styles;
