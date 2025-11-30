import { StyleSheet } from "react-native";
import Colors from "../../../../styles/colors";

const styles = StyleSheet.create({
    container: {
        width: 15,
        height: 15,
        borderRadius: 100,
        backgroundColor: Colors.gray,
    },
    containerActived: {
        backgroundColor: Colors.green,
    },
});

export default styles;
