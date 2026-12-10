export interface Appointment {
    id: string;
    patientId: string;
    practitionerId: string;
    startTime: string;
    endTime: string;
    reason: string;
    notes: string;
    status: string;
    createdAt: string;
    updatedAt: string;
}

export interface AppointmentRequest {
    patientId: string;
    practitionerId: string;
    startTime: string;
    endTime: string;
    reason: string;
    notes: string;
}
