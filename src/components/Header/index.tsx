import { Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const Header = () => {
    const navigation = useNavigation();

    const handlerNavigate = () => {
        if (navigation.canGoBack()) {
            navigation.goBack();
        }
    };
    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={handlerNavigate}
                style={styles.containerButton}>
                <Text style={styles.title}>Voltar</Text>
            </TouchableOpacity>
        </View>
    );
};

export default Header;
