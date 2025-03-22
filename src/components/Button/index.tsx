import { StyleProp, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import styles from "./styles";
import { FC } from "react";

type Size = '50%' | '100%';

interface IProps {
    size?: Size;
    label: string;
    style?: StyleProp<ViewStyle>;
}


const Button: FC<IProps> = ({size = '100%', label, style}) => {

    return (
        <TouchableOpacity style={[styles.container, {width: size}, style]}>
            <View style={styles.button}>
                <Text style={styles.label}>{label}</Text>
            </View>
        </TouchableOpacity>
    );
}

export default Button;