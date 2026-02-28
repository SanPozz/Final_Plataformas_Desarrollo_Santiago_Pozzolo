import { Router } from "express";

import { PrismaClient } from "@prisma/client";

import { verifyToken } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { createCategorySchema } from "../schemas/categories.schema.js";

const router = Router();
const prisma = new PrismaClient();

router.use(verifyToken);

router.get("/", async (req, res) => {
    try {
        const categories = await prisma.category.findMany({
            where: { userId: req.userId },
            orderBy: { createdAt: "desc" }
        });
        res.status(200).json(categories);
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Error trayendo las categorias" });
    }
});

router.post("/", validate(createCategorySchema), async (req, res) => {
    try {
        const { name } = req.body;
        const category = await prisma.category.create({
            data: {
                name,
                userId: req.userId
            }
        });
        res.status(201).json(category);
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Error creando la categoria" });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const category = await prisma.category.findFirst({
            where: {
                id: parseInt(id),
                userId: req.userId
            }
        });
        if (!category) {
            return res.status(404).json({ error: "Categoria no encontrada" });
        }

        await prisma.category.delete({
            where: { id: parseInt(id) }
        });
        res.status(200).json({ message: "Categoria eliminada" });
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Error eliminando la categoria" });
    }
});

export default router;