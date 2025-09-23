import {
    Modal,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { MidwiferyRecordSummary } from "../lib/interfaces/midwifery";
import { dashboardStyles as styles } from "../lib/styles/dashboardStyle";

interface RecordFormModalProps {
    visible: boolean;
    form: any;
    setForm: (updater: (prev: any) => any) => void;
    onClose: () => void;
    onSave: () => void;
    editingRecord: MidwiferyRecordSummary | null;
}

export default function RecordFormModal({
    visible,
    form,
    setForm,
    onClose,
    onSave,
    editingRecord,
}: RecordFormModalProps) {
    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <ScrollView>
                        <Text style={styles.modalTitle}>
                            {editingRecord ? "Edit Rekam Medis" : "Tambah Rekam Medis"}
                        </Text>
                        {Object.keys(form).map((key) => (
                            <TextInput
                                key={key}
                                style={styles.input}
                                placeholder={key.replace("_", " ")}
                                value={(form as any)[key]}
                                onChangeText={(text) =>
                                    setForm((prev) => ({ ...prev, [key]: text }))
                                }
                            />
                        ))}

                        <View style={styles.modalActions}>
                            <TouchableOpacity
                                style={[styles.modalButton, { backgroundColor: "#6b7280" }]}
                                onPress={onClose}
                            >
                                <Text style={styles.modalButtonText}>Batal</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.modalButton, { backgroundColor: "#2563eb" }]}
                                onPress={onSave}
                            >
                                <Text style={styles.modalButtonText}>Simpan</Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}
