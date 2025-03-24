import { ScrollView, View } from "react-native";
import styles from "./styles";
import Title from "../../components/Title";
import Button from "../../components/Button";
import ProgressBar from "../../components/ProgressBar";
import FormInput from "../../components/FormInput";
import Header from "../../components/Header";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import Route from "../../routes/enum";
import { AppStackParamAuthList } from "../../routes/types";

const Password = () => {
    const navigation = useNavigation();
    const { flow } = useRoute<RouteProp<AppStackParamAuthList, Route.Password>>().params
    
    const total = flow === 'Register' ? 3 : 4
    const actual = flow === 'Register' ? 3 : 4
    const title = flow === 'Register' ? undefined : 'Redefinir senha'

    return (
        <>
            <Header/>
            <ScrollView contentContainerStyle={styles.container} bounces>
                <View style={styles.containerBody}>
                    <Title label={title}/>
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
                    <ProgressBar total={total} actual={actual}/>
                    <Button label="Continuar" onPress={() => navigation.navigate(Route.Status, {flow: flow })}/>
                </View>
            </ScrollView>
        </>
    )
}

export default Password;