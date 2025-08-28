import { Request, Response } from "express";
import { createPostService, deletePostService, getAllPostService, getPostByIdService, updatePostService } from "../services/postService";
import { Post } from "../types";

export const createPostController =  async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: "User ID is required" });
        }
        console.log(id);
        
        const { title, content, userId } = req.body;
        const post = {
            id: '',
            title,
            content,
            userId,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        const postData = await createPostService(id, post);    
        res.status(201).json({ 
            message: 'Post berhasil didaftarkan',  
            data: postData
        });
    } catch (err:any) {
        return res.status(400).json({ message: err.message });  
    }
}

export const getAllPostController = async (req: Request, res: Response) => {
    try {
        const post = await getAllPostService();
        res.status(200).json({post});
    } catch(err:any) {
        return res.status(400).json({ message: err.message });  
    }
}

export const getPostByIdController = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: "User ID is required" });
        }
        const user = await getPostByIdService(id);
        res.status(200).json({user})
    } catch (err:any) {
        return res.status(400).json({ message: err.message});
    }
}

export const updatePostController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const data: Post = req.body;  
    const updatedUser = await updatePostService(id, data);

    return res.status(200).json({
      message: 'User berhasil diupdate',
      user: updatedUser,
    });

  } catch (err: any) {
    console.log(err);
    res.status(400).json({ message: err.message || 'Terjadi kesalahan saat memperbarui user' });
  }
};

export const deletePostController = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: "User ID is required" });
        }
        await deletePostService(id);
        res.status(200).json({ message: "Post berhasil dihapus" });
    } catch (err:any) {
        return res.status(400).json({ message: err.message});
    }
}