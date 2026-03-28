import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Appointment {
    id: bigint;
    status: string;
    clinic: string;
    date: string;
    name: string;
    createdAt: bigint;
    time: string;
    message: string;
    phone: string;
}
export interface AuthCredentials {
    password: string;
    email: string;
}
export interface CreateAppointmentArgs {
    clinic: string;
    date: string;
    name: string;
    time: string;
    message: string;
    phone: string;
}
export interface backendInterface {
    adminLogin(input: AuthCredentials): Promise<string | null>;
    adminLogout(token: string): Promise<void>;
    createAppointment(args: CreateAppointmentArgs): Promise<bigint>;
    deleteAppointment(token: string, id: bigint): Promise<void>;
    getAllAppointments(token: string): Promise<Array<Appointment>>;
    getAppointmentById(id: bigint): Promise<Appointment>;
    getAppointmentsByStatus(token: string, status: string): Promise<Array<Appointment>>;
    updateAppointmentStatus(token: string, id: bigint, status: string): Promise<Appointment>;
}
