import { Pencil, Trash2 } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";
import { formatDate } from "../lib/helpers/formatDate";
import { MidwiferyRecordSummary } from "../lib/interfaces/midwifery";
import { dashboardStyles as styles } from "../lib/styles/dashboardStyle";

interface RecordCardProps {
    record: MidwiferyRecordSummary;
    onEdit: (record: MidwiferyRecordSummary) => void;
    onDelete: (id: string, patientName: string) => void;
    onPress: (id: string) => void;
}

export default function RecordCard({
    record,
    onEdit,
    onDelete,
    onPress,
}: RecordCardProps) {
    return (
        <TouchableOpacity
            style={styles.card}
            onPress={() => onPress(record.id)}
        >
            <View style={styles.cardHeader}>
                <Text style={styles.patientName}>{record.patient_name}</Text>
                <View style={styles.actions}>
                    <TouchableOpacity
                        style={[styles.iconButton, styles.viewButton]}
                        onPress={() => onEdit(record)}
                    >
                        <Pencil size={18} color="white" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.iconButton, styles.deleteButton]}
                        onPress={() => onDelete(record.id, record.patient_name)}
                    >
                        <Trash2 size={18} color="white" />
                    </TouchableOpacity>
                </View>
            </View>
            <Text style={styles.subText}>Lahir: {formatDate(record.birth_date)}</Text>
            <Text style={styles.subText}>Status: {record.marital_status}</Text>
        </TouchableOpacity>
    );
}
