import { Request, Response } from "express";
import { loginService } from "../services/authService";

export const loginController = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        console.log(email, password);

        if (!email || !password) {
            return res.status(400).json({ message: "Email dan password wajib diisi" });
        }

        const result = await loginService(email, password);

        res.status(200).json({
            message: 'Login berhasil',
            data: result
        });
    } catch (err: any) {
        res.status(401).json({ message: err.message });
    }
};

