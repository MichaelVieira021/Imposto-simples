import { StyleSheet } from "react-native";
import { Spaces } from "../../styles/spacings";
import Colors from "../../styles/colors";

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        backgroundColor: Colors.green,
        paddingTop: Spaces[10],
    },
});

export default styles;
