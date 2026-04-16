export type UserRole = "admin" | "manager" | "user" | "editor" | "viewer" ; // union type

export interface User {
    id: number;
    fullname: string;
    username: string;
    email: string;
    mobile: string;
    role: UserRole;
    createdAt: string; // ISO date string from the API
}