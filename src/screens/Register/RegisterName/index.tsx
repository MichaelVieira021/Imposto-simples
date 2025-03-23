import { ScrollView, View } from "react-native";
import styles from "./styles";
import Title from "../components/Title";
import Button from "../../../components/Button";
import ProgressBar from "../../../components/ProgressBar";
import FormInput from "../../../components/FormInput";
import Header from "../components/Header";
import { useNavigation } from "@react-navigation/native";
import Route from "../../../routes/enum";

const RegisterName = () => {
    const navigation = useNavigation();

    return (
        <>
            <Header/>
            <ScrollView contentContainerStyle={styles.container} bounces>
                <View style={styles.containerBody}>
                    <Title/>
                    <FormInput 
                        title="Nome"
                        type="email"
                        placeholder="Digite seu nome"
                    />
                </View>
                <View style={styles.containerNext}>
                    <ProgressBar total={3} actual={1}/>
                    <Button label="Continuar" onPress={() => navigation.navigate(Route.RegisterEmail)}/>
                </View>
            </ScrollView>
        </>
    )
}

export default RegisterName;