import { Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";
import Colors from "../../styles/colors";
import { CalculatorCardProps } from "./types";

const CalculatorCard = ({
    title,
    description,
    icon: Icon,
    iconColor = Colors.green,
    onPress,
}: CalculatorCardProps) => {
    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}
            activeOpacity={0.9}>
            <View
                style={[styles.iconContainer, { backgroundColor: iconColor }]}>
                <Icon size={28} color={Colors.white} />
            </View>
            <View style={styles.textContainer}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.description} numberOfLines={2}>
                    {description}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

export default CalculatorCard;
