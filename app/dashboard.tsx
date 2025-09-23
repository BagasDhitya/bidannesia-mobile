import Header from "@/components/Header";
import RecordCard from "@/components/RecordCard";
import RecordFormModal from "@/components/RecordFormModal";
import { useMidwiferyRecords } from "@/hooks/useMidwiferyRecords";
import { supabase } from "@/lib/api/supabase";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Profile } from "../lib/interfaces/midwifery";
import { dashboardStyles as styles } from "../lib/styles/dashboardStyle";

export default function DashboardScreen() {
    const { records, setRecords, loading, fetchRecords } = useMidwiferyRecords();
    const [profile, setProfile] = useState<Profile | null>(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingRecord, setEditingRecord] = useState<any>(null);
    const [form, setForm] = useState({
        patient_name: "",
        birth_date: "",
        marital_status: "",
        chief_complaint: "",
        cycle_regularity: "",
        emotional_status: "",
        lmp_date: "",
        edd_date: "",
    });

    const router = useRouter();

    const fetchProfile = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;
        const { data } = await supabase
            .from("profiles")
            .select("full_name, email")
            .eq("user_id", user.id)
            .single();
        if (data) setProfile(data);
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleDelete = (recordId: string, patientName: string) => {
        Alert.alert("Hapus Rekam Medis", `Yakin hapus pasien ${patientName}?`, [
            { text: "Batal", style: "cancel" },
            {
                text: "Hapus",
                style: "destructive",
                onPress: async () => {
                    await supabase.from("midwifery_records").delete().eq("id", recordId);
                    setRecords(records.filter((r) => r.id !== recordId));
                },
            },
        ]);
    };

    const handleSave = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        if (editingRecord) {
            await supabase.from("midwifery_records").update(form).eq("id", editingRecord.id);
        } else {
            await supabase.from("midwifery_records").insert([{ ...form, user_id: user.id }]);
        }

        setModalVisible(false);
        fetchRecords();
    };

    const handleLogout = async () => {
        Alert.alert("Konfirmasi Logout", "Yakin keluar?", [
            { text: "Batal", style: "cancel" },
            {
                text: "Logout",
                style: "destructive",
                onPress: async () => {
                    await supabase.auth.signOut();
                    router.replace("/auth");
                },
            },
        ]);
    };

    if (loading)
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#2563eb" />
            </View>
        );

    return (
        <SafeAreaView style={styles.safeArea}>
            {profile && <Header profile={profile} onLogout={handleLogout} />}

            <FlatList
                data={records}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <RecordCard
                        record={item}
                        onEdit={(rec) => {
                            setEditingRecord(rec);
                            setForm({
                                ...rec,
                                lmp_date: rec.lmp_date || "",
                                edd_date: rec.edd_date || "",
                            });
                            setModalVisible(true);
                        }}
                        onDelete={handleDelete}
                        onPress={(id) => router.push({ pathname: "/details", params: { id } })}
                    />
                )}
                contentContainerStyle={styles.list}
            />

            <TouchableOpacity
                style={styles.addButton}
                onPress={() => {
                    setEditingRecord(null);
                    setForm({
                        patient_name: "",
                        birth_date: "",
                        marital_status: "",
                        chief_complaint: "",
                        cycle_regularity: "",
                        emotional_status: "",
                        lmp_date: "",
                        edd_date: "",
                    });
                    setModalVisible(true);
                }}
            >
                <Text style={styles.addButtonText}>+ Tambah Rekam Medis</Text>
            </TouchableOpacity>

            <RecordFormModal
                visible={modalVisible}
                form={form}
                setForm={setForm}
                onClose={() => setModalVisible(false)}
                onSave={handleSave}
                editingRecord={editingRecord}
            />
        </SafeAreaView>
    );
}
