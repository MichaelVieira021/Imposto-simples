import { ScrollView, View } from "react-native";
import styles from "./styles";
import Title from "../../components/Title";
import Button from "../../components/Button";
import ProgressBar from "../../components/ProgressBar";
import FormInput from "../../components/FormInput";
import Header from "../../components/Header";
import { useNavigation } from "@react-navigation/native";
import Route from "../../routes/enum";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

type inputType = {
    password: string;
    confirmPassword: string;
}

const loginSchema = z.object({
    password: z.string()
        .nonempty('Senha obrigatoria')
        .min(8, "A senha deve ter no mínimo 8 caracteres")
        .regex(/[A-Z]/, "Deve conter pelo menos 1 letra maiúscula")
        .regex(/[0-9]/, "Deve conter pelo menos 1 número")
        .regex(/[!@#$%^&*(),.?"':{};|<>]/, "Deve conter pelo menos 1 caractere especial")
        // .refine(
        //     (value) => !/\s/.test(value),
        //     { message: "Remova os espaços para continuar" }
        //   )
        .refine(
            (value) => /^[A-Za-z0-9!@#$%^&*(),.?"':{};|<>]+$/.test(value),
            {
              message: "Caracteres inválidos. Use apenas letras, números e os símbolos permitidos. !@#$%^&*(),.?\":{};|<>]'/</>",
            }
          ),
    confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword']
})

const Password = () => {
    const navigation = useNavigation();

    const { control, handleSubmit, formState: {errors}, clearErrors } = useForm<inputType>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            password: '',
            confirmPassword: ''
        },
        reValidateMode: "onSubmit"
    });

    const handlerNavigation = (data: inputType) => {
        navigation.navigate(Route.Status, {flow: 'Register' })
    }

    return (
        <>
            <Header/>
            <ScrollView contentContainerStyle={styles.container} bounces>
                <View style={styles.containerBody}>
                    <Title />

                    <Controller
                        control={control}
                        name="password"
                        render={({field: {onChange}}) => (
                            <FormInput 
                                title="Senha" 
                                secure
                                placeholder="Digite sua senha"
                                keyboardType="default"
                                onChangeText={(text) => {
                                    onChange(text);
                                    if (errors.password || errors.confirmPassword) {
                                        clearErrors(["password", "confirmPassword"]);
                                    }
                                }
                            }
                                errorMessage={errors.password?.message}
                            />
                        )}
                    />
                    <Controller
                        control={control}
                        name="confirmPassword"
                        render={({field: {onChange}}) => (
                            <FormInput 
                                title="Confirmar senha" 
                                secure
                                placeholder="Confirme sua senha"
                                keyboardType="default"
                                onChangeText={(text) => {
                                    onChange(text);
                                    if (errors.confirmPassword) {
                                        clearErrors("confirmPassword");
                                    }
                                }
                            }
                                errorMessage={errors.confirmPassword?.message}
                            />
                        )}
                    />
                </View>
                <View style={styles.containerNext}>
                    <ProgressBar total={3} actual={3}/>
                    <Button label="Continuar" onPress={handleSubmit(handlerNavigation)}/>
                </View>
            </ScrollView>
        </>
    )
}

export default Password;