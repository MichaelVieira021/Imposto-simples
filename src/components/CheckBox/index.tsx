import { Pressable, Text, TextInput, View } from "react-native";
import styles from "./styles";
import { FC } from "react";

interface IProps {
    label: string;
    isActived: boolean;
    onToggleActive: () => void;
}


const CheckBox: FC<IProps> = ({isActived, label, onToggleActive}) => {

    return (
        <View style={styles.container}>
            <Pressable style={{ padding: 5}} onPress={onToggleActive}>
                <View style={[styles.checkBox, isActived ? styles.checkBoxActived : null]}/>
            </Pressable>
            <Text style={styles.label}>{label}</Text>
        </View>
    );
}

export default CheckBox;