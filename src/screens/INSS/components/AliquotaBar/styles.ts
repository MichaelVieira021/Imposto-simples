import { StyleSheet } from "react-native";
import Colors from "../../../../styles/colors";
import typescale from "../../../../styles/typescale";

const styles = StyleSheet.create({
    container: {
        width: "100%",
        gap: 8,
    },
    labelsContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        paddingHorizontal: 5,
    },
    label: {
        ...typescale.font.bold14,
        color: Colors.gray,
    },
    labelActive: {
        color: Colors.green,
    },
    barContainer: {
        flexDirection: "row",
        height: 12,
        borderRadius: 6,
        overflow: "hidden",
        gap: 2,
    },
    barSegment: {
        flex: 1,
        height: "100%",
        position: "relative",
        overflow: "hidden",
    },
    barSegmentFirst: {
        borderTopLeftRadius: 6,
        borderBottomLeftRadius: 6,
    },
    barSegmentLast: {
        borderTopRightRadius: 6,
        borderBottomRightRadius: 6,
    },
    barSegmentBackground: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: Colors.blackT50,
    },
    barSegmentProgress: {
        position: "absolute",
        top: 0,
        left: 0,
        bottom: 0,
        backgroundColor: "transparent",
    },
    barSegmentCompleted: {
        backgroundColor: Colors.green,
    },
    aliquotaLabel: {
        ...typescale.font.regular12,
        color: Colors.gray,
    },
});

export default styles;
