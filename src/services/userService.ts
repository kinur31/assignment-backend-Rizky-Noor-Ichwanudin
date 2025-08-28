const bcrypt = require('bcrypt');
const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();
import { Pengguna, PenggunaWithDecryptedNIK, Register } from '../types';
import { decryptData, encryptData } from '../utils/encryption';
import { Prisma } from '../generated/prisma';

export const registerService = async (data: Register) => {
    const { name, email, password, nik, role } = data;

    // Check apakah email sudah terdaftar
    const existingUser = await prisma.pengguna.findUnique({ where: { email } });
    if (existingUser) {
        throw new Error('User dengan email tersebut sudah terdaftar');
    }

    // Cek apakah NIK sudah terdaftar
    const existingNIK = await prisma.pengguna.findUnique({ where: {nik}})
    if(existingNIK){
        throw new Error('NIK tersebut telah terdaftar')
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const encryptedNik = encryptData(nik);
    const newUser = await prisma.pengguna.create({
        data: {
            name,
            email,
            password: hashedPassword,
            nik: encryptedNik,
            role
        }
    });

    return newUser;
}

export const getAllUserService = async (): Promise<PenggunaWithDecryptedNIK[]> => {
  const users = await prisma.pengguna.findMany(); 

  // Iterasi dan mendekripsi NIK setiap pengguna
  const usersWithDecryptedNIK: PenggunaWithDecryptedNIK[] = users.map((user: Pengguna) => {
    if (user.nik) {
      const decryptedNik: string = decryptData(user.nik); 
      return {
        ...user, 
        nik: decryptedNik,  
      };
    }
    return user;  
  });

  return usersWithDecryptedNIK; 
};

export const getUserByIdService = async (id:string)=> {
    // Mencari pengguna berdasarkan id
    const user = await prisma.pengguna.findUnique({
        where: {id},
    });
    if(!user) throw new Error(`User dengan ${id} tidak ditemukan`);

    const decryptedNIK = decryptData(user.nik);

    return {
        ...user,
        nik: decryptedNIK
    }

}

export const updateUserService = async (id: string, data: Register) => {

    const existingUser = await getUserByIdService(id);
    if (!existingUser) throw new Error('User tidak ditemukan');

    const updatedUser = await prisma.pengguna.update({
        where: { id },
        data,
    });

    return updatedUser;
};

export const deleteUserService = async (id:string) => {
  const existingUser = await getUserByIdService(id);
  if (!existingUser) throw new Error('User tidak ditemukan');

  await prisma.pengguna.delete({
    where: { id },
  });

  return;
};  

