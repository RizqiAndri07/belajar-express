import { Request, Response } from "express";
import { UserService } from "../services/user.service";

export class UserController {
  static async create(req: Request, res: Response) {
    try {
      const { name, email } = req.body;
      if (!name || !email) {
        return res.status(400).json({ message: "invalid input" });
      }
      const user = await UserService.createUser({ name, email });
      res.status(200).json({ message: "Berhasil menambahkan User", user });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal server error", error });
    }
  }
  static async getAll(req: Request, res: Response) {
    try {
      const user = await UserService.getUser();
      res.status(200).json({ message: "Berhasil mendapatkan data user", user });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Internal server error", error });
    }
  }
  static async update(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const { name, email } = req.body;
      if (!id) {
        return res.status(400).json({ message: "Invalid input" });
      }
      const user = await UserService.updateUser(id, { name, email });
      res.status(200).json({ message: "berhasil upadate user", user });
    } catch (error: any) {
      console.error(error);
      if (error.code === "P2025") {
        return res.status(400).json({ message: "user not found" });
      }
      res.status(500).json({ message: "internal server error" });
    }
  }
  static async delete(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      if (!id) {
        return res.status(400).json({ message: "invalid id user" });
      }
      await UserService.deleteUser(id);
      res.status(200).json({ message: "berhasil menghapus user" });
    } catch (error: any) {
      console.error(error);

      if (error.code === "P2025") {
        return res.status(404).json({ message: "user not found" });
      }
      res.status(500).json({ message: "internal server error" });
    }
  }
}
