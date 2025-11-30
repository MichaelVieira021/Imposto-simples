import { ScrollView, Text, View } from "react-native";
import styles from "./styles";
import Button from "../../components/Button";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import Route from "../../routes/enum";
import Check from "../../assets/icons/check.svg";
import Check_Reset_Pass from "../../assets/icons/email-inbox.svg";
import { AppStackParamAuthList } from "../../routes/types";
import Page from "../../components/Page";

const Status = () => {
    const { flow } =
        useRoute<RouteProp<AppStackParamAuthList, Route.Status>>().params;
    const navigation = useNavigation();

    const handlerNavigation = () => {
        navigation.reset({
            routes: [{ name: Route.Initial }, { name: Route.Login }],
            index: 1,
        });
    };

    return (
        <Page>
            <ScrollView contentContainerStyle={styles.container} bounces>
                <View style={styles.containerBody1}>
                    {flow === "Register" ? (
                        <>
                            <Check width={200} />
                            <Text style={styles.title}>
                                Conta Criada com Sucesso!
                            </Text>
                            <View style={styles.bar} />
                            <Text style={styles.subTitle}>
                                Sua jornada começa aqui. Faça login agora e
                                explore as diversas ferramentas e recursos que
                                temos para oferecer.
                            </Text>
                        </>
                    ) : (
                        <>
                            <Check_Reset_Pass width={200} />
                            <Text style={styles.title}>
                                Link de Redefinição de Senha Enviado com Sucesso
                            </Text>
                            <View style={styles.bar} />
                            <Text style={styles.subTitle}>
                                Verifique sua caixa de entrada: Enviamos um
                                e-mail com instruções detalhadas para redefinir
                                sua senha. Caso não encontre o e-mail, verifique
                                sua pasta de spam ou lixo eletrônico.
                            </Text>
                        </>
                    )}
                </View>
                <View style={styles.containerNext}>
                    <Button label="Ok" onPress={handlerNavigation} />
                </View>
            </ScrollView>
        </Page>
    );
};

export default Status;
