import { Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";
import FormInput from "../../components/FormInput";
import CheckBox from "../../components/CheckBox";
import { useState } from "react";
import Button from "../../components/Button";
import Route from "../../routes/enum";
import { NavigatorScreenParams, useNavigation } from "@react-navigation/native";
import Logo from "../../assets/icons/light-logo.svg"
import Header from "../../components/Header";
import { AppStackParamAuthList, AuthStackRouteProp } from "../../routes/types";

const Login = () => {
    const [isActivedCheckBox, setIsActivedCheckBox] = useState<boolean>(false);
    const navigation = useNavigation();

    const handlerCheckBox = () => {
        setIsActivedCheckBox(prev => !prev);
    }

    const handlerNavigation = 
        <Route extends keyof AppStackParamAuthList>
        (rote: Route, param?: AppStackParamAuthList[Route]) => { 
        navigation.navigate(rote, param as any)
    }
    

    return (
        <>
        <Header/>
        <ScrollView contentContainerStyle={styles.container} bounces>
            <View style={styles.containerHeader}>
            <Logo width={120}/>
            <Text style={styles.text}>ENTRAR</Text>
            </View>

            <View style={styles.containerForm}>
                <FormInput 
                    title="E-mail:"
                    type="email"
                    placeholder="Digite seu e-mail"
                />
                <FormInput 
                    title="Senha:"
                    type="password"
                    placeholder="Digite sua senha"
                />
                <View style={styles.containerCheckBox}>
                    <CheckBox 
                        label="Manter Conectado"
                        isActived={isActivedCheckBox}
                        onToggleActive={handlerCheckBox}
                    />
                    <TouchableOpacity onPress={() => handlerNavigation(Route.Email, {flow: 'ResetPassword'})}>
                        <Text style={styles.textForgotYourPassword}>Esqueceu sua senha?</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.containerAcess}>
                <Button size="50%" label="Entrar" onPress={() => console.log('teste')}/>
                <View style={styles.containerRegister}>
                    <Text style={styles.textRegisterd}>Não tem uma conta?</Text>
                    <TouchableOpacity 
                        onPress={() => handlerNavigation(Route.Name)} 
                        style={styles.containerLinkRegister}
                    >
                        <Text style={styles.textRegisterdBold}>Registre agora</Text>
                    </TouchableOpacity>
                </View>
            </View>

        </ScrollView>
        </>
    )
}

export default Login;