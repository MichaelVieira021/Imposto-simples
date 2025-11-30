import { ScrollView, View } from "react-native";
import styles from "./styles";
import Title from "../../components/Title";
import Button from "../../components/Button";
import ProgressBar from "../../components/ProgressBar";
import FormInput from "../../components/FormInput";
import Header from "../../components/Header";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import Route from "../../routes/enum";
import { AppStackParamAuthList, flow } from "../../routes/types";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRegistrationContext } from "../../hooks/useAppContext";
import {
    collection,
    getDocs,
    getFirestore,
    query,
    where,
} from "@react-native-firebase/firestore";
import { useState } from "react";
import AlertModal from "../../components/AlertModal";
import { ButtonState } from "../../components/LoadingIcon/enum";
import uiMessage from "../../utils/firebase/uiMessage";
import Page from "../../components/Page";

type inputType = {
    email: string;
    confirmEmail?: string;
};

const Email = () => {
    const { flow } =
        useRoute<RouteProp<AppStackParamAuthList, Route.Email>>().params;
    const { onChangeDataUserForRegistration } = useRegistrationContext();
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [messageError, setMessageError] = useState({
        visible: false,
        title: "",
        description: "",
    });

    const inputSchema = z
        .object({
            email: z
                .string()
                .nonempty("E-mail obrigatorio")
                .email("Informe um e-mail válido"),
            confirmEmail: z.string().optional(),
        })
        .refine(
            data => {
                if (flow === "Register")
                    return data.email === data.confirmEmail;
                else return true;
            },
            {
                message: "Os e-mails não coincidem",
                path: ["confirmEmail"],
            },
        );

    const {
        control,
        handleSubmit,
        formState: { errors },
        clearErrors,
    } = useForm<inputType>({
        resolver: zodResolver(inputSchema),
        defaultValues: {
            email: "",
            confirmEmail: "",
        },
        reValidateMode: "onSubmit",
    });

    const { actual, navigationParams, nextRoute, title, total } =
        getFlowDetails(flow);

    const handlerNavigation = <Route extends keyof AppStackParamAuthList>(
        rote: Route,
        param?: AppStackParamAuthList[Route],
    ) => {
        navigation.navigate(rote, param as any);
    };

    const onNext = async (data: inputType) => {
        if (flow === "Register") {
            setIsLoading(true);
            const userDocument = query(
                collection(getFirestore(), "users"),
                where("email", "==", data.email),
            );

            getDocs(userDocument)
                .then(response => {
                    console.log(response.docs);
                    if (response.docs.length > 0) {
                        throw new Error("E-mail já está em uso");
                    }
                    onChangeDataUserForRegistration({ email: data.email });
                    handlerNavigation(nextRoute, navigationParams(data));
                })
                .catch(error => {
                    setMessageError({
                        visible: true,
                        title: uiMessage.errorTitle,
                        description: error.message,
                    });
                })
                .finally(() => {
                    setIsLoading(false);
                });
        } else {
            handlerNavigation(nextRoute, navigationParams(data));
        }
    };

    return (
        <Page>
            <Header />
            <ScrollView contentContainerStyle={styles.container} bounces>
                <View style={styles.containerBody}>
                    <Title label={title} />
                    <Controller
                        control={control}
                        name="email"
                        render={({ field: { onChange } }) => (
                            <FormInput
                                title="E-mail"
                                placeholder="Digite seu e-mail"
                                keyboardType="email-address"
                                onChangeText={text => {
                                    onChange(text);
                                    if (errors.email || errors.confirmEmail) {
                                        clearErrors(["confirmEmail", "email"]);
                                    }
                                }}
                                errorMessage={errors.email?.message}
                            />
                        )}
                    />
                    {flow === "Register" && (
                        <Controller
                            control={control}
                            name="confirmEmail"
                            render={({ field: { onChange } }) => (
                                <FormInput
                                    title="Confirmar e-mail"
                                    placeholder="Confirme seu e-mail"
                                    keyboardType="email-address"
                                    onChangeText={text => {
                                        onChange(text);
                                        if (errors.confirmEmail) {
                                            clearErrors("confirmEmail");
                                        }
                                    }}
                                    errorMessage={errors.confirmEmail?.message}
                                />
                            )}
                        />
                    )}
                </View>
                <View style={styles.containerNext}>
                    <ProgressBar total={total} actual={actual} />
                    <Button
                        label="Continuar"
                        onPress={handleSubmit(onNext)}
                        status={
                            isLoading
                                ? ButtonState.loading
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

export default Email;

type FlowConfig = {
    total: number;
    actual: number;
    title?: string;
    nextRoute: keyof AppStackParamAuthList;
    navigationParams: (data: any) => any;
};

const getFlowDetails = (flow: flow): FlowConfig => {
    if (flow === "Register") {
        return {
            total: 3,
            actual: 2,
            title: undefined,
            nextRoute: Route.Password,
            navigationParams: () => undefined,
        };
    } else {
        return {
            total: 2,
            actual: 1,
            title: "Redefinir senha",
            nextRoute: Route.ConfirmSendCode,
            navigationParams: (data: inputType) => ({ email: data.email }),
        };
    }
};
