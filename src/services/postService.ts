const bcrypt = require('bcrypt');
const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();
import { Pengguna, PenggunaWithDecryptedNIK, Post, Register } from '../types';
import { decryptData, encryptData } from '../utils/encryption';
import { Prisma } from '../generated/prisma';

export const createPostService = async (id:string, data: Post) => {
    const { title, content } = data;

    const newUser = await prisma.post.create({
        data: {
            title,
            content,
            userId: id,
        }
    });

    return newUser;
}

export const getAllPostService = async () => {
  const post = await prisma.post.findMany(); 

  return post; 
};

export const getPostByIdService = async (id:string)=> {
    // Mencari pengguna berdasarkan id
    const user = await prisma.post.findUnique({
        where: {id},
    });
    if(!user) throw new Error(`Post dengan ${id} tidak ditemukan`);

    return user;
}


export const updatePostService = async (id: string, data: Post) => {

    const existingUser = await getPostByIdService(id);
    if (!existingUser) throw new Error('Post tidak ditemukan');

    const updatedUser = await prisma.post.update({
        where: { id },
        data,
    });

    return updatedUser;
};


export const deletePostService = async (id:string) => {
  const existingUser = await getPostByIdService(id);
  if (!existingUser) throw new Error('User tidak ditemukan');

  await prisma.post.delete({
    where: { id },
  });

  return;
};  

