import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { supabase } from "../lib/api/supabase";

interface MidwiferyRecord {
    id: string;
    patient_name: string;
    birth_date: string;
    menarche_age: number | null;
    cycle_length: number | null;
    menstrual_duration: number | null;
    cycle_regularity: string;
    menstrual_complaints: string[];
    lmp_date: string | null;
    edd_date: string | null;
    marital_status: string;
    marriage_count: number | null;
    marriage_age: number | null;
    chief_complaint: string;
    gravida: number | null;
    para: number | null;
    abortus: number | null;
    gestational_age: number | null;
    pregnancy_complications: string[];
    tt_immunization: boolean | null;
    living_with: string | null;
    family_environment: string | null;
    emotional_status: string;
    created_at: string;
    updated_at: string;
}

export default function DetailsScreen() {
    const { id } = useLocalSearchParams();
    const [record, setRecord] = useState<MidwiferyRecord | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const fetchRecord = async () => {
        if (!id) return;
        setLoading(true);
        const { data, error } = await supabase
            .from("midwifery_records")
            .select("*")
            .eq("id", id)
            .single();

        if (error) {
            console.error("Error fetching record details:", error);
            Alert.alert("Error", "Gagal mengambil data rekam medis.");
            router.back();
        } else {
            setRecord(data);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchRecord();
    }, [id]);

    const formatDate = (dateString: string | null) => {
        if (!dateString) return "-";
        return new Date(dateString).toLocaleDateString("id-ID", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    const formatArray = (arr: string[] | null) => {
        if (!arr || arr.length === 0) return "-";
        return arr.join(", ");
    };

    // Updated handleEdit function to use console.log
    const handleEdit = () => {
        if (record) {
            console.log(`Navigating to edit screen for record ID: ${record.id}`);
            // router.push({
            //     pathname: "/edit-record",
            //     params: { recordId: record.id }
            // });
        }
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#2563eb" />
            </View>
        );
    }

    if (!record) {
        return (
            <View style={styles.center}>
                <Text>Rekam medis tidak ditemukan.</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.patientName}>{record.patient_name}</Text>
                    <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
                        <Text style={styles.editButtonText}>Edit</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.detailCard}>
                    <Text style={styles.sectionTitle}>Informasi Pasien</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Tanggal Lahir:</Text> {formatDate(record.birth_date)}</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Umur Menarche:</Text> {record.menarche_age ?? '-'}</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Status Perkawinan:</Text> {record.marital_status}</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Jumlah Kali Menikah:</Text> {record.marriage_count ?? '-'}</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Usia Menikah:</Text> {record.marriage_age ?? '-'}</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Tinggal Bersama:</Text> {record.living_with ?? '-'}</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Lingkungan Keluarga:</Text> {record.family_environment ?? '-'}</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Status Emosional:</Text> {record.emotional_status}</Text>
                </View>
                <View style={styles.detailCard}>
                    <Text style={styles.sectionTitle}>Riwayat Menstruasi</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Siklus:</Text> {record.cycle_length ?? '-'} hari</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Durasi:</Text> {record.menstrual_duration ?? '-'} hari</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Keteraturan Siklus:</Text> {record.cycle_regularity}</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Keluhan Menstruasi:</Text> {formatArray(record.menstrual_complaints)}</Text>
                </View>
                <View style={styles.detailCard}>
                    <Text style={styles.sectionTitle}>Riwayat Kehamilan</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Keluhan Utama:</Text> {record.chief_complaint}</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Gravida (G):</Text> {record.gravida ?? '-'}</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Para (P):</Text> {record.para ?? '-'}</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Abortus (A):</Text> {record.abortus ?? '-'}</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Usia Kehamilan:</Text> {record.gestational_age ?? '-'} minggu</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>HPHT (Hari Pertama Haid Terakhir):</Text> {formatDate(record.lmp_date)}</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>HPL (Hari Perkiraan Lahir):</Text> {formatDate(record.edd_date)}</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Komplikasi Kehamilan:</Text> {formatArray(record.pregnancy_complications)}</Text>
                    <Text style={styles.detailText}><Text style={styles.boldText}>Imunisasi TT:</Text> {record.tt_immunization ? 'Sudah' : 'Belum'}</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f3f4f6",
    },
    container: {
        padding: 16,
    },
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
    },
    patientName: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#1e3a8a",
    },
    editButton: {
        backgroundColor: "#2563eb",
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    editButtonText: {
        color: "white",
        fontWeight: "bold",
    },
    detailCard: {
        backgroundColor: "white",
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 12,
        color: "#333",
        borderBottomWidth: 1,
        borderBottomColor: "#e5e7eb",
        paddingBottom: 8,
    },
    detailText: {
        fontSize: 14,
        color: "#475569",
        lineHeight: 20,
        marginBottom: 8,
    },
    boldText: {
        fontWeight: "bold",
        color: "#1f2937",
    },
});