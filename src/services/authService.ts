const bcrypt = require("bcrypt");
const { PrismaClient } = require("../generated/prisma");
const prisma = new PrismaClient();
const jwt = require("jsonwebtoken");

export const loginService = async (email: string, password: string) => {
    const user = await prisma.pengguna.findUnique({
        where: { email: email }, // Harus menggunakan objek { email: email } di sini
    });

    if (!user) throw new Error("Email tidak terdaftar");

    // Verifikasi password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid)
        throw new Error("Password salah, silahkan cek kembali!");

    // Membuat payload untuk token JWT
    const payload = {
        id: user.id,
        email: user.email,
        name: user.name,
    };

    const secretKey = process.env.JWT_SECRET_KEY;
    if (!secretKey) {
        throw new Error("JWT secret key is not set in environment variables");
    }

    // Generate JWT token dengan payload
    const token = jwt.sign(payload, secretKey, {
        expiresIn: "1hr", // Token expired setelah 1 jam
    });

    return { user: payload, token };
};
