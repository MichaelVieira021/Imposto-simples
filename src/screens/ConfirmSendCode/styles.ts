import { StyleSheet } from "react-native";
import typescale from "../../styles/typescale";
import { Spaces } from "../../styles/spacings";
import Colors from "../../styles/colors";

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingVertical: Spaces[40],
        paddingHorizontal: Spaces[30],
        backgroundColor: Colors.white,
        justifyContent: "space-between",
        gap: 30,
    },
    containerBody: {
        gap: Spaces[40],
    },
    containerNext: {
        gap: Spaces[30],
        alignItems: "center",
    },
    textInformation: {
        ...typescale.font.regular16,
        color: Colors.black,
        textAlign: "center",
    },
    textEmail: {
        ...typescale.font.bold20,
        color: Colors.green,
    },
});

export default styles;
