import { StyleSheet } from "react-native";
import Colors from "../../styles/colors";
import typescale from "../../styles/typescale";

const styles = StyleSheet.create({
    container: {
        gap: 5,
    },
    input: {
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderColor: Colors.green,
        borderRadius: 5,
        padding: 15,
        paddingRight: 50,
        ...typescale.font.regular16,
        color: Colors.black,
    },
    title: {
        ...typescale.font.bold16,
        color: Colors.black,
    },
    errorMessage: {
        ...typescale.font.regular14,
        color: Colors.red,
    },
    containerInput: {
        // backgroundColor: 'red',
        // justifyContent: 'center'
    },
    viewPass: {
        position: "absolute",
        // backgroundColor: 'red',
        padding: 12,
        right: 1,
        top: 1,
    },
});

export default styles;
