import { StyleSheet } from "react-native";
import Colors from "../../styles/colors";
import typescale from "../../styles/typescale";
import { Spaces } from "../../styles/spacings";

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        gap: Spaces[15],
        marginBottom: Spaces[20],
        marginHorizontal: Spaces[25],
    },
    avatarContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: Colors.blackT10,
        justifyContent: "center",
        alignItems: "center",
    },
    avatarText: {
        ...typescale.font.bold20,
        color: Colors.white,
    },
    infoContainer: {
        flex: 1,
    },
    name: {
        ...typescale.font.bold16,
        color: Colors.white,
    },
    email: {
        ...typescale.font.regular12,
        color: Colors.white,
        opacity: 0.8,
    },
    logoutButton: {
        padding: Spaces[10],
        backgroundColor: Colors.blackT10,
        borderRadius: 12,
    },
});

export default styles;
