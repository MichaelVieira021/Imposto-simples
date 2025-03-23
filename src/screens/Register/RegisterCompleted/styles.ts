import { StyleSheet } from "react-native";
import typescale from "../../../styles/typescale";
import { Spaces } from "../../../styles/spacings";
import Colors from "../../../styles/colors";
import Title from "../components/Title";

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingVertical: Spaces[40],
        paddingHorizontal: Spaces[30],
        backgroundColor: Colors.white,
        justifyContent: 'space-between',
        gap:30
    },
    containerBody: {
        gap: Spaces[20],
        alignItems: 'center',
        justifyContent: 'center',
    },
    containerBody1: {
        flex: 1,
        gap: Spaces[40],
        alignItems: 'center',
        justifyContent: 'center',
    },
    subTitle: {
        ...typescale.font.regular20,
        color: Colors.black
    },
    title: {
        ...typescale.font.bold48,
        color: Colors.black
    },
    containerNext: {
        gap: Spaces[30],
        alignItems: 'center',
        justifyContent: 'flex-end'
    }
})

export default styles;