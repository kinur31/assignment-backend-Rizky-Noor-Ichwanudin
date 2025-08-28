import { Request, Response } from "express";
import { deleteUserService, getAllUserService, getUserByIdService, registerService, updateUserService } from "../services/userService";
import { Register } from "../types";

export const registerController =  async (req: Request, res: Response) => {
    try {
        const { name, email, password, nik, role } = req.body;
        const user = { name, email, password, nik, role };
        const userData = await registerService(user);    
        res.status(201).json({ 
            message: 'User berhasil didaftarkan',  
            data: userData
        });
    } catch (err:any) {
        return res.status(400).json({ message: err.message });  
    }
}

export const getAllUserController = async (req: Request, res: Response) => {
    try {
        const users = await getAllUserService();
        res.status(200).json({users});
    } catch(err:any) {
        return res.status(400).json({ message: err.message });  
    }
}

export const getUserByIdController = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: "User ID is required" });
        }
        const user = await getUserByIdService(id);
        res.status(200).json({user})
    } catch (err:any) {
        return res.status(400).json({ message: err.message});
    }
}

export const updateUserController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const data: Register = req.body;  
    const updatedUser = await updateUserService(id, data);

    return res.status(200).json({
      message: 'User berhasil diupdate',
      user: updatedUser,
    });

  } catch (err: any) {
    console.log(err);
    res.status(400).json({ message: err.message || 'Terjadi kesalahan saat memperbarui user' });
  }
};

export const deleteUserController = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: "User ID is required" });
        }
        await deleteUserService(id);
        res.status(200).json({ message: "User berhasil dihapus" });
    } catch (err:any) {
        return res.status(400).json({ message: err.message});
    }
}