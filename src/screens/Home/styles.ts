import { StyleSheet } from "react-native";
import typescale from "../../styles/typescale";
import { Spaces } from "../../styles/spacings";
import Colors from "../../styles/colors";

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingVertical: Spaces[40],
        paddingHorizontal: Spaces[30],
        backgroundColor: Colors.black,
        justifyContent: 'center',
        alignItems: 'center',
        gap:60
    },
    containerBody: {
        // gap: 10,
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    containerButton: {
        gap: Spaces[20]
    },
    text: {
        ...typescale.font.bold32,
        color: Colors.white,
        lineHeight: 40
    },
    subText: {
        ...typescale.font.regular16,
        color: Colors.white,
        textAlign: 'center'
    },
    bar: {
        flex: 1,
        backgroundColor: Colors.blackT50,
        height: 0.5,
        width: '50%',
    },
    containerBar: {
        alignItems: 'center',
        marginVertical: Spaces[20],
        gap: 5,
        flexDirection: 'row'
    },
    textBar: {
        ...typescale.font.regular14,
        color: Colors.blackT50
    },
    
})

export default styles;