
export interface User{
    id: number;
    name: string;
    email: string;
    username: string;
    phone?: string;
    website?: string;
    address?: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
    } | undefined;
    company?: {
        name: string;
        catchPhrase: string;
        bs: string;
    } | undefined;
}

export interface UserState{
    users: User[];
    selectedUser: User | null;
    isLoading: boolean;
    isError: boolean;
}

export interface NewUser{
    id?: number;
    name: string;
    email: string;
    username: string;
}