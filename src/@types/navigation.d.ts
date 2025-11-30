import "@react-navigation/native";
import { AppStackParamAuthList } from "../routes/types";

type RootStackParamList = AppStackParamAuthList;

declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList {}
    }
}
