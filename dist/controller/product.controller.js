import { productService } from "../services/product.service";
export const productController = {
    async getAll(req, res) {
        const products = await productService.getall();
        res.status(201).json({
            products,
        });
    },
    async create(req, res) {
        const data = req.body;
        if (!data.name ||
            !data.description ||
            !data.image ||
            typeof data.price !== "number") {
            return res.status(400).json({
                message: "invalid input",
            });
        }
        const prodcuct = await productService.create(data);
        res.status(201).json({
            message: "Created Product succes",
            data: prodcuct,
        });
    },
    async update(req, res) {
        const id = req.params.id;
        const data = req.body;
        const updated = await productService.update(id, data);
        res.status(200).json({
            message: "Product updated",
            data: updated,
        });
    },
    async delete(req, res) {
        const id = req.params.id;
        await productService.delete(id);
        res.status(204).send();
    },
};
