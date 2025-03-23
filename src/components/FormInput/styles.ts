import { StyleSheet } from "react-native";
import Colors from "../../styles/colors";
import typescale from "../../styles/typescale";


const styles = StyleSheet.create({
    container: {
        gap: 5
    },
    input: {
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderColor: Colors.green,
        borderRadius: 5,
        padding: 15,
        ...typescale.font.regular16,
        color: Colors.black
    },
    title: {
        ...typescale.font.bold16,
        color: Colors.black
    }
})

export default styles;