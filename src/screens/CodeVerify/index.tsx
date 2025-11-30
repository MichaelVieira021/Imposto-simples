import { ScrollView, View } from "react-native";
import styles from "./styles";
import Title from "../../components/Title";
import Button from "../../components/Button";
import ProgressBar from "../../components/ProgressBar";
import FormInput from "../../components/FormInput";
import Header from "../../components/Header";
import { useNavigation } from "@react-navigation/native";
import Route from "../../routes/enum";
import { AppStackParamAuthList } from "../../routes/types";
import Page from "../../components/Page";

const CodeVerify = () => {
    const navigation = useNavigation();

    const handlerNavigation = <Route extends keyof AppStackParamAuthList>(
        rote: Route,
        param?: AppStackParamAuthList[Route],
    ) => {
        navigation.navigate(rote, param as any);
    };

    return (
        <Page>
            <Header />
            <ScrollView contentContainerStyle={styles.container} bounces>
                <View style={styles.containerBody}>
                    <Title label={"Redefinir senha"} />
                    <FormInput
                        title="Code"
                        placeholder="Informe o codigo aqui"
                    />
                </View>
                <View style={styles.containerNext}>
                    <ProgressBar total={4} actual={3} />
                    <Button
                        label="Continuar"
                        onPress={() => handlerNavigation(Route.Password)}
                    />
                </View>
            </ScrollView>
        </Page>
    );
};

export default CodeVerify;
