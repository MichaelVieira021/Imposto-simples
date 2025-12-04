import { StyleSheet } from "react-native";
import { Spaces } from "../../styles/spacings";
import Colors from "../../styles/colors";
import typescale from "../../styles/typescale";

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    flatListContent: {
        gap: Spaces[15],
    },
    welcomeContainer: {
        paddingHorizontal: Spaces[25],
        paddingVertical: Spaces[20],
    },
    welcomeTitle: {
        ...typescale.font.bold24,
        color: Colors.white,
        marginBottom: Spaces[5],
    },
    welcomeSubtitle: {
        ...typescale.font.regular14,
        color: Colors.white,
        opacity: 0.9,
    },
    scrollView: {
        flex: 1,
        backgroundColor: Colors.lightGray,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
    },
    scrollContent: {
        padding: Spaces[25],
        paddingBottom: Spaces[40],
    },
    sectionTitle: {
        ...typescale.font.bold16,
        color: Colors.blackT70,
        marginBottom: Spaces[15],
    },
    cardsContainer: {
        gap: Spaces[15],
    },
});

export default styles;
