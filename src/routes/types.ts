import { RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';

import Route from "./enum"

export type AppStackParamAuthList = {
    [Route.Login]: undefined,
    [Route.RegisterName]: undefined,
    [Route.RegisterEmail]: undefined,
    [Route.RegisterPassword]: undefined,
    [Route.RegisterCompleted]: undefined,
    [Route.Initial]: undefined

}

// Tipo genérico para as propriedades de navegação de cada tela (usando a enum Route)
export type AuthStackScreenProps<T extends keyof AppStackParamAuthList> =
  NativeStackScreenProps<AppStackParamAuthList, T>;

// Tipo genérico para as propriedades de navegação (usando a enum Route)
export type AuthStackNavigationProp<T extends keyof AppStackParamAuthList> =
  NativeStackNavigationProp<AppStackParamAuthList, T>;

// Tipo genérico para as propriedades de rota (usando a enum Route)
export type AuthStackRouteProp<T extends keyof AppStackParamAuthList> =
  RouteProp<AppStackParamAuthList, T>;