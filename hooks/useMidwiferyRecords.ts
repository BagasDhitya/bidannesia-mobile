import { supabase } from "@/lib/api/supabase";
import { useEffect, useState } from "react";
import { MidwiferyRecordSummary } from "../lib/interfaces/midwifery";

export function useMidwiferyRecords() {
    const [records, setRecords] = useState<MidwiferyRecordSummary[]>([]);
    const [loading, setLoading] = useState(true);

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

        if (!error && data) setRecords(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchRecords();
    }, []);

    return { records, setRecords, loading, fetchRecords };
}
