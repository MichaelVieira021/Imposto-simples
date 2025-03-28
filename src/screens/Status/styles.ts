import { StyleSheet } from "react-native";
import typescale from "../../styles/typescale";
import { Spaces } from "../../styles/spacings";
import Colors from "../../styles/colors";
import Title from "../../components/Title";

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
        // gap: Spaces[20],
        // alignItems: 'center',
        // justifyContent: 'center',
    },
    containerBody1: {
        flex: 1,
        gap: Spaces[20],
        alignItems: 'center',
        justifyContent: 'center',
    },
    subTitle: {
        ...typescale.font.regular16,
        color: Colors.black,
        textAlign: 'center'
    },
    title: {
        ...typescale.font.bold24,
        color: Colors.black,
        marginTop: Spaces[40],
        textAlign: 'center'
    },
    containerNext: {
        gap: Spaces[30],
        alignItems: 'center',
        justifyContent: 'flex-end'
    },
    bar: {
        width: '60%',
        height: 0.5,
        backgroundColor: Colors.black,
    },
})

export default styles;