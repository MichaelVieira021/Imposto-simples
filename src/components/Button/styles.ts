import { StyleSheet } from "react-native";
import Colors from "../../styles/colors";
import typescale from "../../styles/typescale";
import CheckBox from ".";
import { Spaces } from "../../styles/spacings";


const styles = StyleSheet.create({
    container: {
        padding: Spaces[10],
        width: '50%',
        backgroundColor: Colors.green,
        borderRadius: 5
    },
    button: {
        alignItems: 'center',
    },
    label: {
        ...typescale.font.bold16,
        color: Colors.white
    }
})

export default styles;