import { StyleSheet } from "react-native";
import typescale from "../../styles/typescale";
import { Spaces } from "../../styles/spacings";
import Colors from "../../styles/colors";

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        backgroundColor: Colors.green,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: Colors.white,
    },
    safeArea: {
        flex: 1,
        backgroundColor: Colors.green,
    },
    container: {
        flexGrow: 1,
        backgroundColor: Colors.lightGray,
    },
    header: {
        backgroundColor: Colors.green,
        paddingHorizontal: Spaces[25],
        paddingTop: Spaces[10],
        paddingBottom: Spaces[40],
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    backButton: {
        marginBottom: Spaces[15],
        alignSelf: "flex-start",
    },
    title: {
        ...typescale.font.bold24,
        color: Colors.white,
        marginBottom: Spaces[10],
    },
    subtitle: {
        ...typescale.font.regular16,
        color: Colors.white,
        opacity: 0.9,
        marginBottom: Spaces[25],
    },
    inputContainer: {
        gap: Spaces[10],
    },
    inputLabel: {
        ...typescale.font.regular14,
        color: Colors.white,
        opacity: 0.9,
    },
    inputWrapper: {
        backgroundColor: Colors.blackT10,
        borderRadius: 10,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: Spaces[15],
        height: 55,
    },
    currencyPrefix: {
        ...typescale.font.regular24,
        color: Colors.white,
        marginRight: Spaces[10],
    },
    input: {
        flex: 1,
        ...typescale.font.regular20,
        color: Colors.white,
        padding: 0,
        lineHeight: 24,
    },
    content: {
        flex: 1,
        paddingHorizontal: Spaces[25],
        paddingTop: Spaces[30],
        gap: Spaces[30],
    },
    resultContainer: {
        alignItems: "flex-start",
        gap: Spaces[10],
    },
    resultTitle: {
        ...typescale.font.bold20,
        color: Colors.black,
    },
    resultDescription: {
        ...typescale.font.regular16,
        color: Colors.gray,
    },
    resultValueContainer: {
        flexDirection: "row",
        alignItems: "baseline",
        gap: Spaces[5],
    },
    resultCurrency: {
        ...typescale.font.bold24,
        color: Colors.green,
    },
    resultValue: {
        ...typescale.font.bold32,
        color: Colors.green,
    },
    saveButton: {
        marginTop: Spaces[10],
        marginBottom: Spaces[40],
    },
    bottomNav: {
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        backgroundColor: Colors.white,
        paddingVertical: Spaces[15],
        borderTopWidth: 1,
        borderTopColor: Colors.lightGray,
    },
    navItem: {
        alignItems: "center",
        gap: Spaces[5],
    },
    navLabelActive: {
        ...typescale.font.bold12,
        color: Colors.green,
    },
    navLabel: {
        ...typescale.font.regular12,
        color: Colors.gray,
    },
});

export default styles;
