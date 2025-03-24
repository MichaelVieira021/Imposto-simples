import { ScrollView, Text, View } from "react-native";
import styles from "./styles";
import Button from "../../components/Button";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import Route from "../../routes/enum";
import Check from "../../assets/icons/check.svg"
import Check_Reset_Pass from "../../assets/icons/check-lock.svg"
import { AppStackParamAuthList } from "../../routes/types";

const Status = () => {
    const navigation = useNavigation();
    const { flow } = useRoute<RouteProp<AppStackParamAuthList, Route.Status>>().params

    const handlerNavigation = () => {
        navigation.reset({
            routes: [{ name: Route.Initial }, { name: Route.Login }],
            index: 1
        })
    }

    return (
            <ScrollView contentContainerStyle={styles.container} bounces>
                <View style={styles.containerBody1}>
                    {flow === 'Register'?
                        <>
                            <Check width={200}/> 
                            <Text style={styles.title}>Parabéns!</Text>
                            <View style={styles.bar}/>
                            <Text style={styles.subTitle}>Sua conta foi criado com sucesso</Text>
     
                        </>
                        : 
                        <>
                            <Check_Reset_Pass width={200}/> 
                            <Text style={styles.title}>Redefinição Concluída</Text>
                            <View style={styles.bar}/>
                            <Text style={styles.subTitle}>Sua senha foi redefinida com sucesso. Agora você pode acessar sua conta.</Text>
                        </>
                    }
                </View>
                <View style={styles.containerNext}>
                    <Button label="Ok" onPress={handlerNavigation}/>
                </View>
            </ScrollView>
    )
}

export default Status;