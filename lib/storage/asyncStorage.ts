import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "supabase_token";

export async function saveToken(token: string): Promise<void> {
    try {
        await AsyncStorage.setItem(TOKEN_KEY, token);
    } catch (err) {
        console.error("Failed to save token", err);
    }
}

export async function getToken(): Promise<string | null> {
    try {
        return await AsyncStorage.getItem(TOKEN_KEY);
    } catch (err) {
        console.error("Failed to get token", err);
        return null;
    }
}

export async function removeToken(): Promise<void> {
    try {
        await AsyncStorage.removeItem(TOKEN_KEY);
    } catch (err) {
        console.error("Failed to remove token", err);
    }
}
