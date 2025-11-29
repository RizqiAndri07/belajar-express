import { prisma } from "../lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const authService = {
    register: async (data) => {
        const userExist = await prisma.user.findUnique({
            where: { email: data.email },
        });
        if (userExist)
            throw new Error("Email already exists");
        const hashedPassword = await bcrypt.hash(data.password, 10);
        return prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: hashedPassword,
                role: data.role || "CUSTOMER",
            },
        });
    },
    login: async (data) => {
        const user = await prisma.user.findUnique({
            where: { email: data.email },
        });
        if (!user)
            throw new Error("user not found");
        const passwordMatch = await bcrypt.compare(data.password, user.password);
        if (!passwordMatch)
            throw new Error("user not found");
        const token = jwt.sign({
            id: user.id,
            email: user.email,
            role: user.role,
        }, process.env.JWT_SECRET, { expiresIn: "1d" });
        return { user, token };
    },
};
