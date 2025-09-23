import { supabase } from "@/lib/api/supabase";
import { saveToken } from "@/lib/storage/asyncStorage";
import { useRouter } from "expo-router";
import { useState } from "react";

export function useAuth() {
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
                // LOGIN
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
                // REGISTER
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

    const toggleAuth = () => {
        setIsLogin(!isLogin);
        setForm({ email: "", password: "", full_name: "" });
        setError("");
    };

    return {
        form,
        isLogin,
        loading,
        error,
        handleChange,
        handleSubmit,
        toggleAuth,
    };
}
