import { FlatList, ScrollView, Text, View } from "react-native";
import UserHeader from "../../components/UserHeader";
import Page from "../../components/Page";
import CalculatorCard from "../../components/CalculatorCard";
import Colors from "../../styles/colors";
import styles from "./styles";
import useCalculatorNavigation from "./items";
import { CalculatorCardProps } from "../../components/CalculatorCard/types";

const Home = () => {
    const items: CalculatorCardProps[] = useCalculatorNavigation();

    console.log(items);

    return (
        <Page
            backgroundColor={Colors.green}
            statusBarStyle="light-content"
            edges={["top"]}>
            <UserHeader />

            <View style={styles.container}>
                <View style={styles.welcomeContainer}>
                    <Text style={styles.welcomeTitle}>
                        Bem-vindo ao Imposto Simples
                    </Text>
                    <Text style={styles.welcomeSubtitle}>
                        Calcule INSS, IRRF e salário líquido de forma clara e
                        precisa.
                    </Text>
                </View>

                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}>
                    <Text style={styles.sectionTitle}>Calculadoras</Text>

                    <View style={styles.cardsContainer}>
                        <FlatList
                            data={items}
                            keyExtractor={(_, index) => index.toString()}
                            renderItem={({ item }) => (
                                <CalculatorCard {...item} />
                            )}
                            contentContainerStyle={styles.flatListContent}
                            scrollEnabled={false}
                        />
                    </View>
                </ScrollView>
            </View>
        </Page>
    );
};

export default Home;
