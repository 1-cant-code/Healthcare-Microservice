import { api } from "./axios";
import type { Appointment, AppointmentRequest } from "../types/appointment";

const ENDPOINT = "/api/appointments";

export const appointmentApi = {

    getAppointments: async (): Promise<Appointment[]> => {
        const response = await api.get<Appointment[]>(ENDPOINT);
        return response.data;
    },

    createAppointment: async (
        request: AppointmentRequest
    ): Promise<Appointment> => {
        const response = await api.post<Appointment>(ENDPOINT, request);
        return response.data;
    },

    updateAppointment: async (
        id: string,
        request: AppointmentRequest
    ): Promise<Appointment> => {
        const response = await api.put<Appointment>(
            `${ENDPOINT}/${id}`,
            request
        );
        return response.data;
    },

    deleteAppointment: async (id: string): Promise<void> => {
        await api.delete(`${ENDPOINT}/${id}`);
    },
};
