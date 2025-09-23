import { saveToken } from "@/lib/storage/asyncStorage";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { supabase } from "../lib/api/supabase";

export default function AuthScreen() {
    const router = useRouter();
    const [form, setForm] = useState({ email: "", password: "", full_name: "" });
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (key: string, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const handleSubmit = async () => {
        setLoading(true);
        setError("");

        try {
            if (isLogin) {
                const { data, error } = await supabase.auth.signInWithPassword({
                    email: form.email,
                    password: form.password,
                });

                if (error) throw error;

                if (data.session?.access_token) {
                    await saveToken(data.session.access_token);
                }

                router.replace("/dashboard");
            } else {
                const { data, error } = await supabase.auth.signUp({
                    email: form.email,
                    password: form.password,
                });

                if (error) throw error;

                if (data.session?.access_token) {
                    await saveToken(data.session.access_token);
                }

                const user = data.user;
                if (user) {
                    const { error: upsertError } = await supabase
                        .from("profiles")
                        .upsert(
                            { user_id: user.id, full_name: form.full_name },
                            { onConflict: "user_id" }
                        );
                    if (upsertError) throw upsertError;
                }

                router.replace("/dashboard");
            }
        } catch (err: any) {
            setError(err.message || "Terjadi kesalahan tak terduga");
        } finally {
            setLoading(false);
        }
    };


    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <View style={styles.header}>
                <View style={styles.logo}>
                    <Text style={styles.logoText}>🩺</Text>
                </View>
                <Text style={styles.title}>Bidanessia</Text>
                <Text style={styles.subtitle}>Sistem Asuhan Kebidanan Digital</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>{isLogin ? "Masuk" : "Daftar"}</Text>
                <Text style={styles.cardDesc}>
                    {isLogin
                        ? "Masuk ke akun Anda untuk melanjutkan"
                        : "Buat akun baru untuk memulai"}
                </Text>

                {!isLogin && (
                    <TextInput
                        style={styles.input}
                        placeholder="Nama Lengkap"
                        value={form.full_name}
                        onChangeText={(v) => handleChange("full_name", v)}
                    />
                )}

                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={form.email}
                    onChangeText={(v) => handleChange("email", v)}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    secureTextEntry
                    value={form.password}
                    onChangeText={(v) => handleChange("password", v)}
                />

                {error ? <Text style={styles.error}>{error}</Text> : null}

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleSubmit}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.buttonText}>
                            {isLogin ? "Masuk" : "Daftar"}
                        </Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.switchAuth}
                    onPress={() => {
                        setIsLogin(!isLogin);
                        setForm({ email: "", password: "", full_name: "" });
                        setError("");
                    }}
                >
                    <Text style={styles.switchText}>
                        {isLogin
                            ? "Belum punya akun? Daftar di sini"
                            : "Sudah punya akun? Masuk di sini"}
                    </Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#f0f9ff" },
    header: { alignItems: "center", marginBottom: 30 },
    logo: { backgroundColor: "#2563eb", borderRadius: 50, padding: 15, marginBottom: 10 },
    logoText: { fontSize: 28, color: "white" },
    title: { fontSize: 28, fontWeight: "bold", color: "#1e3a8a" },
    subtitle: { fontSize: 14, color: "#475569", marginTop: 4 },
    card: { backgroundColor: "white", borderRadius: 12, padding: 20, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 10, elevation: 4 },
    cardTitle: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 4 },
    cardDesc: { textAlign: "center", color: "#64748b", marginBottom: 20 },
    input: { borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 8, padding: 12, marginBottom: 12 },
    error: { color: "red", marginBottom: 10, textAlign: "center" },
    button: { backgroundColor: "#2563eb", padding: 14, borderRadius: 8, alignItems: "center" },
    buttonText: { color: "white", fontSize: 16, fontWeight: "bold" },
    switchAuth: { marginTop: 16, alignItems: "center" },
    switchText: { color: "#2563eb", fontWeight: "600" },
});
