import { StyleProp, Text, TextStyle, TouchableOpacity, View, ViewStyle } from "react-native";
import styles from "./styles";
import { FC } from "react";

type Size = '50%' | '100%';

interface IProps {
    size?: Size;
    label: string;
    style?: StyleProp<ViewStyle>;
    onPress: () => void;
    textColor?: StyleProp<TextStyle>
}


const Button: FC<IProps> = ({size = '100%', label, style, onPress, textColor}) => {

    return (
        <TouchableOpacity style={[styles.container, {width: size}, style]} onPress={onPress}>
            <View style={styles.button}>
                <Text style={[styles.label, textColor]}>{label}</Text>
            </View>
        </TouchableOpacity>
    );
}

export default Button;