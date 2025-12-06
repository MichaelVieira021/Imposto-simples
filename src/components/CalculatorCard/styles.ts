import { StyleSheet } from "react-native";
import Colors from "../../styles/colors";
import typescale from "../../styles/typescale";
import { Spaces } from "../../styles/spacings";

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: Colors.white,
        borderRadius: 16,
        padding: Spaces[20],
        gap: Spaces[15],
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 14,
        justifyContent: "center",
        alignItems: "center",
    },
    textContainer: {
        flex: 1,
    },
    title: {
        ...typescale.font.bold16,
        color: Colors.black,
        marginBottom: 4,
    },
    description: {
        ...typescale.font.regular14,
        color: Colors.gray,
    },
});

export default styles;
