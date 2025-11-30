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
        justifyContent: "center",
        gap: 30,
    },
    containerHeader: {
        alignItems: "center",
    },
    containerLogo: {
        alignItems: "center",
    },
    containerForm: {
        gap: Spaces[25],
    },
    containerCheckBox: {
        paddingHorizontal: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    text: {
        ...typescale.font.bold32,
        color: Colors.blackT70,
    },
    containerRegister: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },
    containerLinkRegister: {
        padding: 10,
    },
    textRegisterd: {
        ...typescale.font.regular14,
        color: Colors.black,
    },
    textRegisterdBold: {
        ...typescale.font.bold14,
        color: Colors.black,
    },
    bar: {
        flex: 1,
        backgroundColor: Colors.green,
        height: 2.5,
        marginTop: Spaces[5],
        width: "60%",
    },
    containerBar: {
        alignItems: "center",
        gap: 5,
        flexDirection: "row",
    },
    textBar: {
        ...typescale.font.regular14,
        color: Colors.blackT50,
    },
    textForgotYourPassword: {
        ...typescale.font.regular14,
        color: Colors.blackT70,
        borderBottomWidth: 0.4,
    },
    containerAcess: {
        alignItems: "center",
        gap: Spaces[25],
        marginVertical: Spaces[30],
    },
    containerForgot: {
        padding: 5,
    },
});

export default styles;
