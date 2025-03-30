import { ScrollView, Text, View } from "react-native";
import styles from "./styles";
import Button from "../../components/Button";
import { useNavigation } from "@react-navigation/native";
import { useAuthContext } from "../../hooks/useAppContext";
import LoadingIcon from "../../components/LoadingIcon";
import { LoadingColor, LoadingSize } from "../../components/LoadingIcon/enum";

const Home = () => {
    const navigation = useNavigation();
    const {logouth, user} = useAuthContext();

    return (
        <ScrollView contentContainerStyle={styles.container} bounces>
            <View style={styles.containerBody}>
                <Text style={styles.text}>HOME</Text>
            <LoadingIcon color={LoadingColor.GREEN} size={LoadingSize.LARGE}/>
            <Text style={styles.text}>{user.name}</Text>
            <Text style={styles.text}>{user.email}</Text>
            </View>
                <Button label="Sair" onPress={logouth}/>
        </ScrollView>
    )
}

export default Home;