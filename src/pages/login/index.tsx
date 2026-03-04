import React from "react";
import { Text, View, Image, TextInput, TouchableOpacity, StatusBar } from "react-native";
import { styles } from "./styles";
import Logo from "../../assets/logo.png";

export default function Login() {
    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <View style={styles.boxTop}>
                <Image 
                    source={Logo}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.title}>FreteRun</Text>
            </View>

            <View style={styles.boxMid}>
                <TextInput
                    style={styles.input}
                    placeholder="E-mail"
                    placeholderTextColor="#999"
                />

                <TextInput
                    style={styles.input}
                    placeholder="Senha"
                    placeholderTextColor="#999"
                    secureTextEntry
                />

                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Entrar</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}