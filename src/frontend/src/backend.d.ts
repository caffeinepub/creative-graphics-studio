import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Service {
    title: string;
    description: string;
    priceRange: string;
}
export interface ContactMessage {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export type Time = bigint;
export interface PortfolioItem {
    title: string;
    description: string;
    category: string;
}
export interface backendInterface {
    addPortfolioItem(title: string, category: string, description: string): Promise<void>;
    addService(title: string, description: string, priceRange: string): Promise<void>;
    getAllContactMessages(): Promise<Array<ContactMessage>>;
    getAllPortfolioItems(): Promise<Array<PortfolioItem>>;
    getAllPortfolioItemsByCategory(category: string): Promise<Array<PortfolioItem>>;
    getAllServices(): Promise<Array<Service>>;
    getServiceByTitle(title: string): Promise<Service | null>;
    submitContactMessage(name: string, email: string, message: string): Promise<void>;
}
