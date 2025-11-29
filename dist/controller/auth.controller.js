import { authService } from "../services/auth.service";
export const authController = {
    async register(req, res) {
        try {
            const user = await authService.register(req.body);
            res.status(201).json({
                message: "Register succed",
                data: user,
            });
        }
        catch (err) {
            res.status(400).json({
                message: err.message,
            });
        }
    },
    async login(req, res) {
        try {
            const result = await authService.login(req.body);
            res.status(200).json({
                message: "Login success",
                token: result.token,
                user: result.user,
            });
        }
        catch (error) {
            res.status(400).json({
                message: error.message,
            });
        }
    },
};
