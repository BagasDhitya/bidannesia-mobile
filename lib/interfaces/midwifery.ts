export interface MidwiferyRecordSummary {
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

export interface MidwiferyRecordDetail {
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


export interface Profile {
    full_name: string;
    email: string;
}
