import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Button,
    FlatList,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // Tambahkan import ini
import { supabase } from "../lib/api/supabase";

interface MidwiferyRecord {
    id: string;
    patient_name: string;
    birth_date: string;
    marital_status: string;
    chief_complaint: string;
    cycle_regularity: string;
    emotional_status: string;
    created_at: string;
    lmp_date: string | null;
    edd_date: string | null;
    user_id: string;
}

export default function DashboardScreen() {
    const [records, setRecords] = useState<MidwiferyRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingRecord, setEditingRecord] = useState<MidwiferyRecord | null>(null);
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

    // Ambil data
    const fetchRecords = async () => {
        setLoading(true);
        const {
            data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
            setLoading(false);
            return;
        }

        const { data, error } = await supabase
            .from("midwifery_records")
            .select("*")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false });

        if (error) console.error("Error fetching records:", error);
        else setRecords(data || []);

        setLoading(false);
    };

    useEffect(() => {
        fetchRecords();
    }, []);

    // Format tanggal
    const formatDate = (dateString: string) => {
        if (!dateString) return "-";
        return new Date(dateString).toLocaleDateString("id-ID", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    // Hapus record
    const handleDelete = (recordId: string, patientName: string) => {
        Alert.alert(
            "Hapus Rekam Medis",
            `Apakah Anda yakin ingin menghapus rekam medis pasien ${patientName}?`,
            [
                { text: "Batal", style: "cancel" },
                {
                    text: "Hapus",
                    style: "destructive",
                    onPress: async () => {
                        const { error } = await supabase
                            .from("midwifery_records")
                            .delete()
                            .eq("id", recordId);

                        if (error) console.error("Error deleting record:", error);
                        else setRecords(records.filter((r) => r.id !== recordId));
                    },
                },
            ]
        );
    };

    // Open modal untuk tambah/edit
    const openModal = (record?: MidwiferyRecord) => {
        if (record) {
            setEditingRecord(record);
            setForm({
                patient_name: record.patient_name,
                birth_date: record.birth_date,
                marital_status: record.marital_status,
                chief_complaint: record.chief_complaint,
                cycle_regularity: record.cycle_regularity,
                emotional_status: record.emotional_status || "",
                lmp_date: record.lmp_date || "",
                edd_date: record.edd_date || "",
            });
        } else {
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
        }
        setModalVisible(true);
    };

    // Simpan form
    const handleSave = async () => {
        const {
            patient_name,
            birth_date,
            marital_status,
            chief_complaint,
            cycle_regularity,
            emotional_status,
            lmp_date,
            edd_date,
        } = form;

        const {
            data: { user },
        } = await supabase.auth.getUser();
        if (!user) return;

        if (editingRecord) {
            // Update
            const { error } = await supabase
                .from("midwifery_records")
                .update({
                    patient_name,
                    birth_date,
                    marital_status,
                    chief_complaint,
                    cycle_regularity,
                    emotional_status,
                    lmp_date: lmp_date || null,
                    edd_date: edd_date || null,
                })
                .eq("id", editingRecord.id);

            if (error) console.error(error);
        } else {
            // Insert
            const { error } = await supabase.from("midwifery_records").insert([
                {
                    patient_name,
                    birth_date,
                    marital_status,
                    chief_complaint,
                    cycle_regularity,
                    emotional_status,
                    lmp_date: lmp_date || null,
                    edd_date: edd_date || null,
                    user_id: user.id,
                },
            ]);

            if (error) console.error(error);
        }

        setModalVisible(false);
        fetchRecords();
    };

    const renderRecord = ({ item }: { item: MidwiferyRecord }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({ pathname: "/details", params: { id: item.id } })}
        >
            <View style={styles.cardHeader}>
                <Text style={styles.patientName}>{item.patient_name}</Text>
                <View style={styles.actions}>
                    <TouchableOpacity
                        style={[styles.button, styles.viewButton]}
                        onPress={() => openModal(item)}
                    >
                        <Text style={styles.buttonText}>Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.button, styles.deleteButton]}
                        onPress={() => handleDelete(item.id, item.patient_name)}
                    >
                        <Text style={styles.buttonText}>Hapus</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <Text style={styles.subText}>Lahir: {formatDate(item.birth_date)}</Text>
            <Text style={styles.subText}>Status: {item.marital_status}</Text>
        </TouchableOpacity>
    );

    if (loading)
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#2563eb" />
            </View>
        );

    return (
        <SafeAreaView style={styles.safeArea}>
            <FlatList
                data={records}
                keyExtractor={(item) => item.id}
                renderItem={renderRecord}
                contentContainerStyle={styles.list}
            />

            {/* Tombol tambah */}
            <TouchableOpacity style={styles.addButton} onPress={() => openModal()}>
                <Text style={styles.addButtonText}>+ Tambah Rekam Medis</Text>
            </TouchableOpacity>

            {/* Modal CRUD */}
            <Modal visible={modalVisible} animationType="slide" transparent>
                <View style={styles.modalOverlay}>
                    <ScrollView contentContainerStyle={styles.modalContent}>
                        <Text style={styles.modalTitle}>
                            {editingRecord ? "Edit Rekam Medis" : "Tambah Rekam Medis"}
                        </Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Nama Pasien"
                            value={form.patient_name}
                            onChangeText={(v) => setForm({ ...form, patient_name: v })}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Tanggal Lahir (YYYY-MM-DD)"
                            value={form.birth_date}
                            onChangeText={(v) => setForm({ ...form, birth_date: v })}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Status Perkawinan"
                            value={form.marital_status}
                            onChangeText={(v) => setForm({ ...form, marital_status: v })}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Keluhan Utama"
                            value={form.chief_complaint}
                            onChangeText={(v) => setForm({ ...form, chief_complaint: v })}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Siklus Haid"
                            value={form.cycle_regularity}
                            onChangeText={(v) => setForm({ ...form, cycle_regularity: v })}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Status Emosional"
                            value={form.emotional_status}
                            onChangeText={(v) => setForm({ ...form, emotional_status: v })}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="HPHT (YYYY-MM-DD)"
                            value={form.lmp_date}
                            onChangeText={(v) => setForm({ ...form, lmp_date: v })}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="HPL (YYYY-MM-DD)"
                            value={form.edd_date}
                            onChangeText={(v) => setForm({ ...form, edd_date: v })}
                        />

                        <View style={{ flexDirection: "row", gap: 12, marginTop: 16 }}>
                            <Button title="Batal" color="#6b7280" onPress={() => setModalVisible(false)} />
                            <Button title="Simpan" onPress={handleSave} />
                        </View>
                    </ScrollView>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f3f4f6", // Berikan latar belakang yang konsisten
    },
    list: { padding: 16, paddingBottom: 100 },
    card: {
        backgroundColor: "white",
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    cardHeader: { flexDirection: "row", justifyContent: "space-between" },
    patientName: { fontSize: 18, fontWeight: "bold", color: "#1e3a8a" },
    actions: { flexDirection: "row", gap: 8 },
    button: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
    viewButton: { backgroundColor: "#2563eb" },
    deleteButton: { backgroundColor: "#dc2626" },
    buttonText: { color: "white", fontWeight: "600" },
    subText: { fontSize: 14, color: "#475569", marginTop: 4 },
    center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
    addButton: {
        position: "absolute",
        bottom: 30,
        left: 16,
        right: 16,
        backgroundColor: "#2563eb",
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
    },
    addButtonText: { color: "white", fontSize: 16, fontWeight: "bold" },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
    },
    modalContent: {
        backgroundColor: "white",
        margin: 20,
        borderRadius: 12,
        padding: 16,
    },
    modalTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 12 },
    input: {
        borderWidth: 1,
        borderColor: "#cbd5e1",
        borderRadius: 8,
        padding: 10,
        marginBottom: 12,
    },
});