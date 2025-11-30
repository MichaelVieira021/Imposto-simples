import { StyleSheet } from "react-native";
import Colors from "../../styles/colors";
import typescale from "../../styles/typescale";

const styles = StyleSheet.create({
    container: {
        height: 50,
        backgroundColor: Colors.green,
        borderRadius: 5,
        justifyContent: "center",
    },
    button: {
        alignItems: "center",
    },
    label: {
        ...typescale.font.bold16,
        color: Colors.white,
    },
});

export default styles;
