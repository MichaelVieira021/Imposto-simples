import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";
import FormInput from "../../components/FormInput";
import CheckBox from "../../components/CheckBox";
import { useState } from "react";
import Button from "../../components/Button";
import Route from "../../routes/enum";
import { useNavigation } from "@react-navigation/native";
import Logo from "../../assets/icons/light-logo.svg";
import Header from "../../components/Header";
import { AppStackParamAuthList } from "../../routes/types";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuthContext } from "../../hooks/useAppContext";
import { ButtonState } from "../../components/LoadingIcon/enum";
import AlertModal from "../../components/AlertModal";
import uiMessage from "../../utils/firebase/uiMessage";
import Page from "../../components/Page";

type inputType = {
    email: string;
    password: string;
};

const loginSchema = z.object({
    email: z
        .string()
        .nonempty("E-mail obrigatorio")
        .email("Informe um email válido"),
    password: z.string().nonempty("Senha obrigatoria"),
});

const Login = () => {
    const navigation = useNavigation();
    const [isActivedCheckBox, setIsActivedCheckBox] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { handlerSignIn } = useAuthContext();
    const [messageError, setMessageError] = useState({
        visible: false,
        title: "",
        description: "",
    });

    const {
        control,
        handleSubmit,
        formState: { errors },
        clearErrors,
    } = useForm<inputType>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
        reValidateMode: "onSubmit",
    });

    const handlerCheckBox = () => {
        setIsActivedCheckBox(prev => !prev);
    };

    const handlerNavigation = <Route extends keyof AppStackParamAuthList>(
        rote: Route,
        param?: AppStackParamAuthList[Route],
    ) => {
        navigation.navigate(rote, param as any);
        clearErrors("password");
    };

    const handlerLogin = async (data: inputType) => {
        try {
            setIsLoading(true);
            await handlerSignIn(data.email, data.password, isActivedCheckBox);
        } catch (error: any) {
            const errorMessage = error.message.includes("invalid-credential")
                ? "E-mail ou senha incorreto"
                : error.message;
            setMessageError({
                visible: true,
                title: uiMessage.errorTitle,
                description: errorMessage,
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Page>
            <Header />
            <ScrollView contentContainerStyle={styles.container} bounces>
                <View style={styles.containerHeader}>
                    <Logo width={120} />
                    <Text style={styles.text}>ENTRAR</Text>
                </View>

                <View style={styles.containerForm}>
                    <Controller
                        control={control}
                        name="email"
                        render={({ field: { onChange } }) => (
                            <FormInput
                                title="E-mail:"
                                placeholder="Digite seu e-mail"
                                keyboardType="email-address"
                                onChangeText={text => {
                                    onChange(text);
                                    if (errors.email || errors.password) {
                                        clearErrors(["email", "password"]);
                                    }
                                }}
                                errorMessage={errors.email?.message}
                            />
                        )}
                    />
                    <Controller
                        control={control}
                        name="password"
                        render={({ field: { onChange } }) => (
                            <FormInput
                                title="Senha:"
                                secure
                                placeholder="Digite sua senha"
                                keyboardType="default"
                                onChangeText={text => {
                                    onChange(text);
                                    if (errors.password) {
                                        clearErrors("password");
                                    }
                                }}
                                errorMessage={errors.password?.message}
                            />
                        )}
                    />
                    <View style={styles.containerCheckBox}>
                        <CheckBox
                            label="Manter conectado"
                            isActived={isActivedCheckBox}
                            onToggleActive={handlerCheckBox}
                        />
                        <TouchableOpacity
                            onPress={() =>
                                handlerNavigation(Route.Email, {
                                    flow: "ResetPassword",
                                })
                            }
                            style={styles.containerForgot}>
                            <Text style={styles.textForgotYourPassword}>
                                Esqueceu sua senha?
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.containerAcess}>
                    <Button
                        size="50%"
                        label="Entrar"
                        onPress={handleSubmit(handlerLogin)}
                        status={
                            isLoading
                                ? ButtonState.loading
                                : ButtonState.enabled
                        }
                    />
                    <View style={styles.containerRegister}>
                        <Text style={styles.textRegisterd}>
                            Não tem uma conta?
                        </Text>
                        <TouchableOpacity
                            onPress={() => handlerNavigation(Route.Name)}
                            style={styles.containerLinkRegister}>
                            <Text style={styles.textRegisterdBold}>
                                Registre agora
                            </Text>
                        </TouchableOpacity>
                    </View>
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

export default Login;
