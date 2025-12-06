import { CalculatorCardProps } from "../../components/CalculatorCard/types";
import { Calculator } from "lucide-react-native";
import Colors from "../../styles/colors";
import Route from "../../routes/enum";
import { AppStackNavigationProp } from "../../routes/types";
import { useNavigation } from "@react-navigation/native";

const useCalculatorNavigation = () => {
    const navigation = useNavigation<AppStackNavigationProp<any>>();

    const items: CalculatorCardProps[] = [
        {
            title: "INSS",
            description:
                "Calcule sua contribuição previdenciária com base no salário bruto",
            icon: Calculator,
            iconColor: Colors.green,
            onPress: () => navigation.navigate(Route.INSS),
        },
    ];

    return items;
};

export default useCalculatorNavigation;
