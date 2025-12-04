import { RouteProp } from "@react-navigation/native";
import {
    NativeStackNavigationProp,
    NativeStackScreenProps,
} from "@react-navigation/native-stack";

import Route from "./enum";

export type flow = "Register" | "ResetPassword";

export type AppStackParamAuthList = {
    [Route.Login]: undefined;
    [Route.Name]: undefined;
    [Route.Email]: { flow: flow };
    [Route.Password]: undefined;
    [Route.Status]: { flow: flow };
    [Route.Initial]: undefined;
    [Route.ConfirmSendCode]: { email: string };
    [Route.CodeVerify]: undefined;
};

export type AppStackParamList = {
    [Route.Home]: undefined;
    [Route.INSS]: undefined;
};

// Tipo genérico para as propriedades de navegação de cada tela (usando a enum Route)
export type AuthStackScreenProps<T extends keyof AppStackParamAuthList> =
    NativeStackScreenProps<AppStackParamAuthList, T>;

// Tipo genérico para as propriedades de navegação (usando a enum Route)
export type AuthStackNavigationProp<T extends keyof AppStackParamAuthList> =
    NativeStackNavigationProp<AppStackParamAuthList, T>;

// Tipo genérico para as propriedades de rota (usando a enum Route)
export type AuthStackRouteProp<T extends keyof AppStackParamAuthList> =
    RouteProp<AppStackParamAuthList, T>;

// Tipo genérico para as propriedades de navegação de cada tela (usando a enum Route)
export type AppStackScreenProps<T extends keyof AppStackParamList> =
    NativeStackScreenProps<AppStackParamList, T>;

// Tipo genérico para as propriedades de navegação (usando a enum Route)
export type AppStackNavigationProp<T extends keyof AppStackParamList> =
    NativeStackNavigationProp<AppStackParamList, T>;

// Tipo genérico para as propriedades de rota (usando a enum Route)
export type AppStackRouteProp<T extends keyof AppStackParamList> = RouteProp<
    AppStackParamList,
    T
>;
