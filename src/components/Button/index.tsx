import {
    StyleProp,
    Text,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";
import styles from "./styles";
import { FC } from "react";
import LoadingIcon from "../LoadingIcon";
import { ButtonState, LoadingColor } from "../LoadingIcon/enum";

type Size = "50%" | "100%";

interface IProps {
    size?: Size;
    label: string;
    style?: StyleProp<ViewStyle>;
    onPress: () => void;
    textColor?: StyleProp<TextStyle>;
    status?: ButtonState;
    loadingColor?: LoadingColor;
}

const Button: FC<IProps> = ({
    size = "100%",
    label,
    style,
    onPress,
    textColor,
    status = ButtonState.enabled,
    loadingColor = LoadingColor.WHITE,
}) => {
    return (
        <TouchableOpacity
            style={[styles.container, { width: size }, style]}
            onPress={
                status === ButtonState.disabled ||
                status === ButtonState.loading
                    ? undefined
                    : onPress
            }
            activeOpacity={
                status === ButtonState.disabled ||
                status === ButtonState.loading
                    ? 1
                    : 0.2
            }>
            <View style={styles.button}>
                {status === ButtonState.loading ? (
                    <LoadingIcon color={loadingColor} />
                ) : (
                    <Text style={[styles.label, textColor]}>{label}</Text>
                )}
            </View>
        </TouchableOpacity>
    );
};

export default Button;
