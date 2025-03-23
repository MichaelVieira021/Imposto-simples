import { Image, Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";
import FormInput from "../../components/FormInput";
import CheckBox from "../../components/CheckBox";
import { useState } from "react";
import Button from "../../components/Button";
import Colors from "../../styles/colors";
import Route from "../../routes/enum";
import { useNavigation } from "@react-navigation/native";

const Login = () => {
    const [isActivedCheckBox, setIsActivedCheckBox] = useState<boolean>(false);
    const navigation = useNavigation();

    const handlerCheckBox = () => {
        setIsActivedCheckBox(prev => !prev);
    }

    const handlerNavigationRegister = () => navigation.navigate(Route.RegisterName)

    return (
        <ScrollView contentContainerStyle={styles.container} bounces>
            <View style={styles.containerLogo}>
                <Image source={require('../../assets/icons/logo.png')}/>
            </View>

            <Text style={styles.text}>Seja Bem Vindo!</Text>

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
                    <Pressable>
                        <Text style={styles.textForgotYourPassword}>Esqueceu sua senha?</Text>
                    </Pressable>
                </View>
            </View>

            <View style={styles.containerAcess}>
                <Button size="50%" label="Entrar" onPress={() => console.log('teste')}/>
                <View style={styles.containerRegister}>
                    <Text style={styles.textRegisterd}>Não tem uma conta?</Text>
                    <TouchableOpacity onPress={handlerNavigationRegister} style={styles.containerLinkRegister}>
                        <Text style={styles.textRegisterdBold}>Registre agora</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.containerBar}>
                <View style={styles.bar}/>
                <Text style={styles.textBar}>OU</Text>
                <View style={styles.bar}/>
            </View>

            <Button label="Entrar com Google +" style={{ backgroundColor: Colors.orange}} onPress={() => console.log('teste')}/>
        </ScrollView>
    )
}

export default Login;