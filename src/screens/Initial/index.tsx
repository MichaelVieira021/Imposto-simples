import { Image, Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";
import FormInput from "../../components/FormInput";
import CheckBox from "../../components/CheckBox";
import { useState } from "react";
import Button from "../../components/Button";
import Colors from "../../styles/colors";
import Route from "../../routes/enum";
import Logo from "../../assets/icons/logo.svg"
import { useNavigation } from "@react-navigation/native";

const Initial = () => {
    const navigation = useNavigation();

    const handlerNavigation = (rote: Route, param?: any) => navigation.navigate(rote, param)

    return (
        <ScrollView contentContainerStyle={styles.container} bounces>
            <View style={styles.containerLogo}>
                <Logo width={150}/>
                <View style={[styles.bar, {width: '30%'}]}/>
                <Text style={styles.text}>Seja Bem Vindo!</Text>
                <Text style={styles.subText}>Escolha uma forma para se conectar</Text>
            </View>
            <View style={styles.containerButton}>
                <Button 
                    label="Entrar com E-mail" 
                    style={{ backgroundColor: Colors.green}} 
                    onPress={() => handlerNavigation(Route.Login)}
                />
                <Button 
                    label="Entrar com Google +"
                    style={{ backgroundColor: Colors.orange}}
                    onPress={() => console.log('teste')}
                />
                <View style={styles.containerBar}>
                    <View style={styles.bar}/>
                    <Text style={styles.textBar}>OU</Text>
                    <View style={styles.bar}/>
                </View>
                <Button 
                    label="REGISTRAR" 
                    style={{ backgroundColor: Colors.blue}} 
                    onPress={() => handlerNavigation(Route.Name)}
                />
            </View>
        </ScrollView>
    )
}

export default Initial;