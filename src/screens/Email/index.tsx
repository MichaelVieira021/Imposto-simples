import { ScrollView, View } from "react-native";
import styles from "./styles";
import Title from "../../components/Title";
import Button from "../../components/Button";
import ProgressBar from "../../components/ProgressBar";
import FormInput from "../../components/FormInput";
import Header from "../../components/Header";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import Route from "../../routes/enum";
import { AppStackParamAuthList } from "../../routes/types";
import { useState } from "react";

const Email = () => {
    const navigation = useNavigation();
    const { flow } = useRoute<RouteProp<AppStackParamAuthList, Route.Email>>().params
    const [email, setEmail] = useState<string>('');

    const total = flow === 'Register' ? 3 : 4
    const actual = flow === 'Register' ? 2 : 1

    const handlerNavigation = 
        <Route extends keyof AppStackParamAuthList>
        (rote: Route, param?: AppStackParamAuthList[Route]) => { 
        navigation.navigate(rote, param as any)
    }

    return (
        <>
            <Header />
            <ScrollView contentContainerStyle={styles.container} bounces>
                <View style={styles.containerBody}>
                    <Title label={flow === 'ResetPassword' ? 'Redefinir senha' : undefined}/>
                    <FormInput 
                        title="E-mail"
                        type="email"
                        placeholder="Digite seu e-mail"
                        onChangeText={setEmail}
                        value={email}
                    />
                    {flow === 'Register' &&
                        <FormInput 
                            title="Repita o e-mail"
                            type="email"
                            placeholder="Confirme seu e-mail"
                        />
                    }
                </View>
                <View style={styles.containerNext}>
                    <ProgressBar total={total} actual={actual}/>
                    <Button label="Continuar" onPress={() => handlerNavigation(flow === 'Register' ? Route.Password : Route.ConfirmSendCode, flow === 'Register' ? { flow: 'Register' } : { email: email} )}/>
                </View>
            </ScrollView>
        </>
    )
}

export default Email;