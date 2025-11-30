import { ScrollView, Text, View } from "react-native";
import styles from "./styles";
import Button from "../../components/Button";
import Colors from "../../styles/colors";
import Route from "../../routes/enum";
import Logo from "../../assets/icons/logo.svg";
import { useNavigation } from "@react-navigation/native";
import Page from "../../components/Page";

const Initial = () => {
    const navigation = useNavigation();

    const handlerNavigation = (rote: Route, param?: any) =>
        navigation.navigate(rote, param);

    return (
        <Page>
            <ScrollView contentContainerStyle={styles.container} bounces>
                <View style={styles.containerLogo}>
                    <Logo width={150} />
                    <Text style={styles.text}>Vamos começar!</Text>
                    <Text style={styles.subText}>
                        Entre com um dos métodos abaixo e aproveite sua
                        experiência na plataforma
                    </Text>
                </View>
                <View style={styles.containerButton}>
                    <Button
                        label="Entrar com E-mail"
                        style={{ backgroundColor: Colors.green }}
                        onPress={() => handlerNavigation(Route.Login)}
                    />
                    <Button
                        label="Entrar com Google +"
                        style={{ backgroundColor: Colors.red }}
                        onPress={() => console.log("teste")}
                    />
                    <View style={styles.containerBar}>
                        <View style={styles.bar} />
                        <Text style={styles.textBar}>OU</Text>
                        <View style={styles.bar} />
                    </View>
                    <Button
                        label="REGISTRAR"
                        style={{ backgroundColor: Colors.blue }}
                        onPress={() => handlerNavigation(Route.Name)}
                    />
                </View>
            </ScrollView>
        </Page>
    );
};

export default Initial;
