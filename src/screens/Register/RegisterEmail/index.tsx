import { ScrollView, View } from "react-native";
import styles from "./styles";
import Title from "../components/Title";
import Button from "../../../components/Button";
import ProgressBar from "../../../components/ProgressBar";
import FormInput from "../../../components/FormInput";
import Header from "../components/Header";
import { useNavigation } from "@react-navigation/native";
import Route from "../../../routes/enum";

const RegisterEmail = () => {
    const navigation = useNavigation();

    return (
        <>
            <Header/>
            <ScrollView contentContainerStyle={styles.container} bounces>
                <View style={styles.containerBody}>
                    <Title/>
                    <FormInput 
                        title="E-mail"
                        type="email"
                        placeholder="Digite seu e-mail"
                    />
                    <FormInput 
                        title="Repita o e-mail"
                        type="email"
                        placeholder="Confirme seu e-mail"
                    />
                </View>
                <View style={styles.containerNext}>
                    <ProgressBar total={3} actual={2}/>
                    <Button label="Continuar" onPress={() => navigation.navigate(Route.RegisterPassword)}/>
                </View>
            </ScrollView>
        </>
    )
}

export default RegisterEmail;