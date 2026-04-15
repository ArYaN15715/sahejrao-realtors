import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Lead {
    id: bigint;
    name: string;
    requirement: string;
    timestamp: bigint;
    phone: string;
}
export type SubmitLeadResult = {
    __kind__: "ok";
    ok: bigint;
} | {
    __kind__: "err";
    err: string;
};
export interface backendInterface {
    getLeads(): Promise<Array<Lead>>;
    submitLead(name: string, phone: string, requirement: string): Promise<SubmitLeadResult>;
}
