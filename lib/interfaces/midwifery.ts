export interface MidwiferyRecord {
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

export interface Profile {
    full_name: string;
    email: string;
}
