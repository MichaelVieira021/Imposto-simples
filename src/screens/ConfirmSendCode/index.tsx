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
import { useState } from "react";
import { useAuthContext } from "../../hooks/useAppContext";
import uiMessage from "../../utils/firebase/uiMessage";
import { ButtonState, LoadingColor } from "../../components/LoadingIcon/enum";
import AlertModal from "../../components/AlertModal";
import Page from "../../components/Page";

const ConfirmSendCode = () => {
    const { email } =
        useRoute<RouteProp<AppStackParamAuthList, Route.ConfirmSendCode>>()
            .params;
    const navigation = useNavigation();
    const { handlerForgotPassword } = useAuthContext();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [messageError, setMessageError] = useState({
        visible: false,
        title: "",
        description: "",
    });

    const handlerNavigation = <Route extends keyof AppStackParamAuthList>(
        rote: Route,
        param?: AppStackParamAuthList[Route],
    ) => {
        navigation.navigate(rote, param as any);
    };

    const handlerGoBack = () => {
        if (navigation.canGoBack()) navigation.goBack();
    };

    const forgotPassword = async () => {
        try {
            setIsLoading(true);
            await handlerForgotPassword(email);
            handlerNavigation(Route.Status, { flow: "ResetPassword" });
        } catch (error: any) {
            setMessageError({
                visible: true,
                title: uiMessage.errorTitle,
                description: error.message,
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Page>
            <Header />
            <ScrollView contentContainerStyle={styles.container} bounces>
                <Title label={"Redefinir senha"} />
                <View style={styles.containerBody}>
                    <Text style={styles.textInformation}>
                        Verifique se o e-mail fornecido está correto:{" \n\n"}
                        <Text style={styles.textEmail}>{email}</Text>
                        {" \n\n"}
                        As instruções para redefinir sua senha {"\n"}serão
                        enviadas para este endereço {"\n"}após a confirmação.
                    </Text>
                </View>
                <View style={styles.containerNext}>
                    <ProgressBar total={2} actual={2} />
                    <Button
                        label="Confirmar envio"
                        onPress={forgotPassword}
                        textColor={{ color: Colors.green }}
                        style={{ backgroundColor: undefined }}
                        status={
                            isLoading
                                ? ButtonState.loading
                                : ButtonState.enabled
                        }
                        loadingColor={LoadingColor.GREEN}
                    />
                    <Button
                        label="Alterar e-mail"
                        onPress={handlerGoBack}
                        status={
                            isLoading
                                ? ButtonState.disabled
                                : ButtonState.enabled
                        }
                    />
                </View>
                <AlertModal
                    onPress={() =>
                        setMessageError({
                            visible: false,
                            title: "",
                            description: "",
                        })
                    }
                    visible={messageError.visible}
                    title={messageError.title}
                    description={messageError.description}
                />
            </ScrollView>
        </Page>
    );
};

export default ConfirmSendCode;
