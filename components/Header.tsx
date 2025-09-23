import { getGreeting } from "@/lib/helpers/greeter";
import { MoreVertical } from "lucide-react-native";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { Profile } from "../lib/interfaces/midwifery";
import { dashboardStyles as styles } from "../lib/styles/dashboardStyle";

interface HeaderProps {
    profile: Profile;
    onLogout: () => void;
}

export default function Header({ profile, onLogout }: HeaderProps) {
    return (
        <View style={styles.header}>
            <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
                <Image
                    source={{
                        uri: `https://api.dicebear.com/7.x/initials/png?seed=${profile.full_name}`,
                    }}
                    style={styles.avatar}
                />
                <View>
                    <Text style={styles.welcome}>
                        {getGreeting()},{" "}
                        <Text style={{ fontWeight: "600" }}>{profile.full_name}</Text>
                    </Text>
                    <Text style={styles.time}>
                        {new Date().toLocaleTimeString("id-ID", {
                            hour: "2-digit",
                            minute: "2-digit",
                        })}{" "}
                        |{" "}
                        {new Date().toLocaleDateString("id-ID", {
                            day: "2-digit",
                            month: "short",
                        })}
                    </Text>
                </View>
            </View>

            <TouchableOpacity onPress={onLogout} style={styles.logoutIcon}>
                <MoreVertical size={22} color="#334155" />
            </TouchableOpacity>
        </View>
    );
}
