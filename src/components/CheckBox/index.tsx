import { Pressable, Text, View } from "react-native";
import styles from "./styles";
import { FC } from "react";

interface IProps {
    label: string;
    isActived: boolean;
    onToggleActive: () => void;
}

const CheckBox: FC<IProps> = ({ isActived, label, onToggleActive }) => {
    return (
        <Pressable style={styles.container} onPress={onToggleActive}>
            <Pressable style={{ padding: 5 }} onPress={onToggleActive}>
                <View
                    style={[
                        styles.checkBox,
                        isActived ? styles.checkBoxActived : null,
                    ]}
                />
            </Pressable>
            <Text style={styles.label}>{label}</Text>
        </Pressable>
    );
};

export default CheckBox;
