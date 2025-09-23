import { StyleSheet } from "react-native";

export const authStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "#f0f9ff",
    },
    header: { alignItems: "center", marginBottom: 30 },
    logo: {
        backgroundColor: "#2563eb",
        borderRadius: 50,
        padding: 15,
        marginBottom: 10,
    },
    logoText: { fontSize: 28, color: "white" },
    title: { fontSize: 28, fontWeight: "bold", color: "#1e3a8a" },
    subtitle: { fontSize: 14, color: "#475569", marginTop: 4 },

    card: {
        backgroundColor: "white",
        borderRadius: 12,
        padding: 20,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 4,
    },
    cardTitle: {
        fontSize: 22,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 4,
    },
    cardDesc: { textAlign: "center", color: "#64748b", marginBottom: 20 },

    input: {
        borderWidth: 1,
        borderColor: "#cbd5e1",
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
    },
    error: { color: "red", marginBottom: 10, textAlign: "center" },

    button: {
        backgroundColor: "#2563eb",
        padding: 14,
        borderRadius: 8,
        alignItems: "center",
    },
    buttonText: { color: "white", fontSize: 16, fontWeight: "bold" },

    switchAuth: { marginTop: 16, alignItems: "center" },
    switchText: { color: "#2563eb", fontWeight: "600" },
});
