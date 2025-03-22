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
        justifyContent: 'center',
        gap:30
    },
    containerLogo: {
        alignItems: 'center'
    },
    containerForm:{
        gap: Spaces[25]
    },
    containerCheckBox: {
        paddingHorizontal: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    text: {
        ...typescale.font.regular32,
        color: Colors.black
    },
    containerRegister: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    },
    containerLinkRegister: {
        padding: 10,
    },
    textRegisterd: {
        ...typescale.font.regular14,
        color: Colors.black
    },
    textRegisterdBold: {
        ...typescale.font.bold14,
        color: Colors.black
    },
    bar: {
        flex: 1,
        backgroundColor: Colors.blackT50,
        height: 0.5,
        width: '100%',
    },
    containerBar: {
        alignItems: 'center',
        gap: 5,
        flexDirection: 'row'
    },
    textBar: {
        ...typescale.font.regular14,
        color: Colors.blackT50
    },
    textForgotYourPassword: {
        ...typescale.font.regular14,
        color: Colors.blackT70,
        borderBottomWidth: 0.4,
    },
    containerAcess: {
        alignItems: 'center',
        gap: Spaces[25],
        marginVertical: Spaces[30]
    }
})

export default styles;