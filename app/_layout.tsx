import { Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { getToken } from "../lib/storage/asyncStorage";

export default function RootLayout() {
    const router = useRouter();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        async function checkAuth() {
            const token = await getToken();
            if (token) {
                router.replace("/dashboard");
            } else {
                router.replace("/auth");
            }
            setIsChecking(false);
        }
        checkAuth();
    }, []);

    if (isChecking) {
        return <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="splash" />
        </Stack>;
    }

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="splash" />
            <Stack.Screen name="auth" />
            <Stack.Screen name="dashboard" />
            <Stack.Screen name="details" />
        </Stack>
    );
}
