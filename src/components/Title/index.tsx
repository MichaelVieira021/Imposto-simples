import { Text, View } from "react-native";
import styles from "./styles";

interface IProps {
    label?: string;
}

const Title: React.FC<IProps> = ({ label = "Crie sua conta" }) => {
    return (
        <View>
            <Text style={styles.title}>{label}</Text>
        </View>
    );
};

export default Title;
