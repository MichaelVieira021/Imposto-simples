import { ScrollView, Text, View } from "react-native";
import styles from "./styles";
import Title from "../components/Title";
import Button from "../../../components/Button";
import ProgressBar from "../../../components/ProgressBar";
import FormInput from "../../../components/FormInput";
import Header from "../components/Header";
import { useNavigation } from "@react-navigation/native";
import Route from "../../../routes/enum";
import Check from "../../../assets/icons/check.svg"

const RegisterCompleted = () => {
    const navigation = useNavigation();

    const handlerNavigation = () => {
        navigation.reset({
            routes: [{ name: Route.Initial }, { name: Route.Login }],
            index: 1
        })
    }

    return (
            <ScrollView contentContainerStyle={styles.container} bounces>
                <View style={styles.containerBody1}>
                    <Check width={260}/> 
                    <View style={styles.containerBody}>
                        <Text style={styles.title}>Parabéns!</Text>
                        <Text style={styles.subTitle}>Sua conta foi criado com sucesso</Text>
                    </View>
                </View>
                <View style={styles.containerNext}>
                    <Button label="Ok" onPress={handlerNavigation}/>
                </View>
            </ScrollView>
    )
}

export default RegisterCompleted;