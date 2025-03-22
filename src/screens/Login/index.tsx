import { Image, Pressable, Text, View } from "react-native";
import styles from "./styles";
import FormInput from "../../components/FormInput";
import CheckBox from "../../components/CheckBox";
import Logo from '../../assets/icons/logo.svg'
import { useState } from "react";
import Button from "../../components/Button";
import Colors from "../../styles/colors";

const Login = () => {
    const [isActivedCheckBox, setIsActivedCheckBox] = useState<boolean>(false);

    const handlerCheckBox = () => {
        setIsActivedCheckBox(prev => !prev);
    }

    return (
        <View style={styles.container}>
            <View style={styles.containerLogo}>
                <Image source={require('../../assets/icons/logo.png')}/>
            </View>

            <Text style={styles.text}>Seja Bem Vindo!</Text>

            <View style={styles.containerForm}>
                <FormInput title="Name:" type="email"/>
                <FormInput title="Senha:" type="password"/>
                <View style={styles.containerCheckBox}>
                    <CheckBox label="Manter Conectado" isActived={isActivedCheckBox} onToggleActive={handlerCheckBox}/>
                    <Pressable>
                        <Text style={styles.textForgotYourPassword}>Esqueceu sua senha?</Text>
                    </Pressable>
                </View>
            </View>

            <View style={styles.containerAcess}>
                <Button size="50%" label="Entrar"/>
                <View style={styles.containerRegister}>
                    <Text style={styles.textRegisterd}>Não tem uma conta?</Text>
                    <Pressable>
                        <Text style={styles.textRegisterdBold}>Registre agora</Text>
                    </Pressable>
                </View>
            </View>

            <View style={styles.containerBar}>
                <View style={styles.bar}/>
                <Text style={styles.textBar}>OU</Text>
                <View style={styles.bar}/>
            </View>

            <Button label="Entrar com Google +" style={{ backgroundColor: Colors.orange}}/>
        </View>
    )
}

export default Login;