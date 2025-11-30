import React from "react";
import { Modal, Pressable, Text, View } from "react-native";

import styles from "./styles";
import Button from "../Button";

export interface IAlertProps {
    onPress: () => void;
    description?: string;
    children?: React.ReactNode;
    title?: string;
    visible?: boolean;
}

const AlertModal: React.FC<IAlertProps> = ({
    onPress,
    description,
    title,
    visible,
}) => {
    return (
        <Modal
            animationType="fade"
            presentationStyle="overFullScreen"
            transparent={true}
            visible={visible}>
            <Pressable style={styles.overlay} onPress={onPress}>
                <View style={styles.container}>
                    <View style={{ gap: 20 }}>
                        <View style={styles.containerMessage}>
                            <Text style={styles.title}>{title}</Text>
                            <Text style={styles.description}>
                                {description}
                            </Text>
                        </View>
                        <Button onPress={onPress} label="Ok" />
                    </View>
                </View>
            </Pressable>
        </Modal>
    );
};

export default AlertModal;
