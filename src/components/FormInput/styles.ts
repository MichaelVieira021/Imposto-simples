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
        height: 45,
        padding: 15
    },
    title: {
        ...typescale.font.bold16,
        color: Colors.black
    }
})

export default styles;