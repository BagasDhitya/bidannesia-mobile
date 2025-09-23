// styles/dashboardStyles.ts
import { StyleSheet } from "react-native";

export const dashboardStyles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: "#f3f4f6" },

    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: "white",
        borderBottomWidth: 0.5,
        borderBottomColor: "#e5e7eb",
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
    },

    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginRight: 12,
    },

    welcome: { fontSize: 16, color: "#1e3a8a" },
    time: { fontSize: 13, color: "#64748b", marginTop: 2 },

    logoutIcon: {
        padding: 6,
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
    viewButton: { backgroundColor: "#2563eb" },
    deleteButton: { backgroundColor: "#dc2626" },
    subText: { fontSize: 14, color: "#475569", marginTop: 4 },
    center: { flex: 1, justifyContent: "center", alignItems: "center" },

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
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        padding: 16,
    },
    modalContent: {
        backgroundColor: "white",
        borderRadius: 12,
        padding: 16,
        maxHeight: "90%",
    },
    modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
    input: {
        borderWidth: 1,
        borderColor: "#d1d5db",
        borderRadius: 8,
        padding: 10,
        marginBottom: 12,
    },
    modalActions: { flexDirection: "row", justifyContent: "flex-end", gap: 8 },
    modalButton: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
    },
    modalButtonText: { color: "white", fontWeight: "600" },

    iconButton: {
        padding: 8,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
    },
});
