import { StyleSheet } from "react-native";
import Colors from "../../styles/colors";
import typescale from "../../styles/typescale";
import CheckBox from ".";


const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: 'center',
        gap: 5,
        padding: 5
    },
    title: {
        ...typescale.font.bold16,
        color: Colors.black
    },
    checkBox: {
        height: 12,
        width: 12,
        borderWidth: 1,
        borderColor: Colors.blackT30,
        backgroundColor: Colors.blackT10,
        borderRadius: 3
    },
    checkBoxActived: {
        backgroundColor: Colors.green
    },
    label: {
        ...typescale.font.regular14,
        color: Colors.black
    }
})

export default styles;