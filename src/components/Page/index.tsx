import { ReactNode } from "react";
import { StatusBarStyle, StyleProp, ViewStyle } from "react-native";
import { SafeAreaView, Edge } from "react-native-safe-area-context";
import Colors from "../../styles/colors";

interface PageProps {
    children: ReactNode;
    backgroundColor?: string;
    statusBarStyle?: StatusBarStyle;
    edges?: Edge[];
    style?: StyleProp<ViewStyle>;
}

const Page = ({
    children,
    backgroundColor = Colors.white,
    edges = ["top", "bottom"],
    style,
}: PageProps) => {
    return (
        <SafeAreaView
            style={[{ flex: 1, backgroundColor }, style]}
            edges={edges}>
            {children}
        </SafeAreaView>
    );
};

export default Page;
