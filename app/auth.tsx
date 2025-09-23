import { useAuth } from "@/hooks/useAuth";
import React from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { authStyles as styles } from "../lib/styles/authStyle";

export default function AuthScreen() {
    const {
        form,
        isLogin,
        loading,
        error,
        handleChange,
        handleSubmit,
        toggleAuth,
    } = useAuth();

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.logo}>
                    <Text style={styles.logoText}>🩺</Text>
                </View>
                <Text style={styles.title}>Bidanessia</Text>
                <Text style={styles.subtitle}>Sistem Asuhan Kebidanan Digital</Text>
            </View>

            {/* Card */}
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

                <TouchableOpacity style={styles.switchAuth} onPress={toggleAuth}>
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
