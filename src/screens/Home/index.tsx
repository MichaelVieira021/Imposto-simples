import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";
import UserHeader from "../../components/UserHeader";
import Inss from "../INSS";

const Home = () => {
    return (
        <SafeAreaView style={styles.screenContainer} edges={["top"]}>
            <StatusBar barStyle="light-content" />
            <UserHeader />
            <Inss />
        </SafeAreaView>
    );
};

export default Home;
