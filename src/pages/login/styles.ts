import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0D1B2A", // Azul escuro
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 30,
    },

    boxTop: {
        alignItems: "center",
        marginBottom: 60,
    },

    logo: {
        height: 90,
        width: 90,
        marginBottom: 15,
    },

    title: {
        fontSize: 40,
        fontWeight: "bold",
        color: "#FF3B3B",
    },

    boxMid: {
        width: "100%",
    },

    input: {
        width: "100%",
        height: 55,
        backgroundColor: "#E5E5E5",
        borderRadius: 30,
        paddingHorizontal: 20,
        fontSize: 16,
        marginBottom: 20,
    },

    button: {
        width: "100%",
        height: 55,
        backgroundColor: "#2ECC71", // Verde
        borderRadius: 30,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 10,
    },

    buttonText: {
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: "bold",
    },
});