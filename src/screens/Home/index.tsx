import UserHeader from "../../components/UserHeader";
import Inss from "../INSS";
import Page from "../../components/Page";
import Colors from "../../styles/colors";

const Home = () => {
    return (
        <Page
            backgroundColor={Colors.green}
            statusBarStyle="light-content"
            edges={["top"]}>
            <UserHeader />
            <Inss />
        </Page>
    );
};

export default Home;
