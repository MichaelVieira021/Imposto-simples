import { StyleSheet } from "react-native";
import typescale from "../../../../styles/typescale";
import Colors from "../../../../styles/colors";

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.lightGray,
        width: '100%',
        height: 70,
        alignItems: 'flex-end',
        justifyContent: 'center',
        paddingRight: 20
    },
    containerButton: {
        padding: 20,
    },
    title: {
        ...typescale.font.bold20,
        color: Colors.green
    }
})

export default styles;