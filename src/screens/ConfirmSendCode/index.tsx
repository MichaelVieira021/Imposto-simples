import { ScrollView, Text, View } from "react-native";
import styles from "./styles";
import Title from "../../components/Title";
import Button from "../../components/Button";
import ProgressBar from "../../components/ProgressBar";
import FormInput from "../../components/FormInput";
import Header from "../../components/Header";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import Route from "../../routes/enum";
import { AppStackParamAuthList } from "../../routes/types";
import Colors from "../../styles/colors";

const ConfirmSendCode = () => {
    const navigation = useNavigation();

    const { email } = useRoute<RouteProp<AppStackParamAuthList, Route.ConfirmSendCode>>().params

    const handlerNavigation = 
        <Route extends keyof AppStackParamAuthList>
        (rote: Route, param?: AppStackParamAuthList[Route]) => { 
        navigation.navigate(rote, param as any)
    }

    const handlerGoBack = () => {
        if (navigation.canGoBack()) navigation.goBack()
    }

    return (
        <>
            <Header />
            <ScrollView contentContainerStyle={styles.container} bounces>
                <Title label={'Redefinir senha'}/>
                <View style={styles.containerBody}>

                    <Text style={styles.textInformation}>Verifique se o e-mail está correto{' \n\n'}
                        <Text style={styles.textEmail}>
                            {email}
                        </Text>{' \n\n'}
                        O código de autenticação será enviado para este {'\n'}endereço após a confirmação.</Text>

                </View>
                <View style={styles.containerNext}>
                    <ProgressBar total={4} actual={2}/>
                    <Button label="Confirmar envio" onPress={() => handlerNavigation(Route.CodeVerify)} textColor={{color: Colors.green}} style={{ backgroundColor: undefined}}/>
                    <Button label="Alterar e-mail" onPress={handlerGoBack}/>
                </View>
            </ScrollView>
        </>
    )
}

export default ConfirmSendCode;