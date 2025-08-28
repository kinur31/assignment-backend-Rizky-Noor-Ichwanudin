
export interface Register {
    name: string;
    email: string;
    password: string;
    nik: string;
    role: string;  // Enum 'admin' atau 'user'
}

export interface Pengguna {
    id: string;
    name: string;
    email: string;
    password: string;
    nik: string;
    role: string;
}


export interface PenggunaWithDecryptedNIK extends Pengguna {
    nik: string;
}

export interface JwtPayload {
    userId: number;
    username: string;
}

export interface Post {
    id: string;
    title: string;
    content: string;
    userId: Pengguna[];
    createdAt: Date;
    updatedAt: Date;
}

export interface EncryptDataFn {
    (data: string): string;
}

export interface DecryptDataFn {
    (encryptedData: string): string;
}

export interface Login {
    email: string,
    password: string
}