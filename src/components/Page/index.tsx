import { ReactNode } from "react";
import { StatusBar, StatusBarStyle, StyleProp, ViewStyle } from "react-native";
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
    statusBarStyle = "dark-content",
    style,
}: PageProps) => {
    return (
        <SafeAreaView
            style={[{ flex: 1, backgroundColor }, style]}
            edges={edges}>
            <StatusBar
                barStyle={statusBarStyle}
                backgroundColor={backgroundColor}
            />
            {children}
        </SafeAreaView>
    );
};

export default Page;
