import { ScrollView, View } from "react-native";
import styles from "./styles";
import Title from "../components/Title";
import Button from "../../../components/Button";
import ProgressBar from "../../../components/ProgressBar";
import FormInput from "../../../components/FormInput";
import Header from "../components/Header";
import { useNavigation } from "@react-navigation/native";
import Route from "../../../routes/enum";

const RegisterPassword = () => {
    const navigation = useNavigation();
    
    return (
        <>
            <Header/>
            <ScrollView contentContainerStyle={styles.container} bounces>
                <View style={styles.containerBody}>
                    <Title/>
                    <FormInput 
                        title="Senha" 
                        type="password"
                        placeholder="Digite sua senha"
                    />
                    <FormInput 
                        title="Repita a senha" 
                        type="password"
                        placeholder="Confirme sua senha"
                    />
                </View>
                <View style={styles.containerNext}>
                    <ProgressBar total={3} actual={3}/>
                    <Button label="Continuar" onPress={() => navigation.navigate(Route.RegisterCompleted)}/>
                </View>
            </ScrollView>
        </>
    )
}

export default RegisterPassword;