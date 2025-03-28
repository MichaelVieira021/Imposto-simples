import { ScrollView, Text, View } from "react-native";
import styles from "./styles";
import Title from "../../components/Title";
import Button from "../../components/Button";
import ProgressBar from "../../components/ProgressBar";
import Header from "../../components/Header";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import Route from "../../routes/enum";
import { AppStackParamAuthList } from "../../routes/types";
import Colors from "../../styles/colors";

const ConfirmSendCode = () => {

    const { email } = useRoute<RouteProp<AppStackParamAuthList, Route.ConfirmSendCode>>().params
    const navigation = useNavigation();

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

                    <Text style={styles.textInformation}>Verifique se o e-mail fornecido está correto:{' \n\n'}
                        <Text style={styles.textEmail}>
                            {email}
                        </Text>{' \n\n'}
                        As instruções para redefinir sua senha {'\n'}serão enviadas para este endereço {'\n'}após a confirmação.</Text>

                </View>
                <View style={styles.containerNext}>
                    <ProgressBar total={2} actual={2}/>
                    <Button 
                        label="Confirmar envio" 
                        onPress={() => handlerNavigation(Route.Status, {flow: "ResetPassword"})} 
                        textColor={{color: Colors.green}} 
                        style={{ backgroundColor: undefined}}
                    />
                    <Button 
                        label="Alterar e-mail" 
                        onPress={handlerGoBack}
                    />
                </View>
            </ScrollView>
        </>
    )
}

export default ConfirmSendCode;