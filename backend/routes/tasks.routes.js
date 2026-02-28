import { Router } from "express";

import { PrismaClient } from "@prisma/client";

import { verifyToken } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import { createTaskSchema, updateTaskSchema } from "../schemas/task.schema.js";


const router = Router();
const prisma = new PrismaClient();

router.use(verifyToken);

router.get("/", async (req, res) => {
    try {
        const { category } = req.query;
        
        const where = { userId: req.userId };
        
        if (category && category !== 'Tareas') {
            where.category = {
                name: category
            };
        }
        
        const tasks = await prisma.task.findMany({
            where,
            include: {
                category: true
            },
            orderBy: { createdAt: "desc" }
        });

        res.json(tasks);
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Error trayendo las tareas" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const task = await prisma.task.findFirst({
            where: {
                id: parseInt(id),
                userId: req.userId
            },
            include: {
                category: true
            }
        });

        if (!task) {
            return res.status(404).json({ error: "Tarea no encontrada" });
        }
        res.json(task);
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Error trayendo la tarea" });
    }
});

router.post("/", validate(createTaskSchema), async (req, res) => {

    try {

        const { title, description, priority, dueDate, categoryId } = req.body;

        const task = await prisma.task.create({
            data: {
                title,
                description: description || null,
                priority: priority || null,
                dueDate: dueDate ? new Date(dueDate) : null,
                categoryId: categoryId || null,
                userId: req.userId
            },
            include: {
                category: true
            }
        });

        res.status(201).json(task);
        
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Error creando la tarea" });
    }

});

router.put("/:id", validate(updateTaskSchema), async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, priority, dueDate, completed, categoryId } = req.body;

        const task = await prisma.task.findFirst({
            where: {
                id: parseInt(id),
                userId: req.userId
            }
        });

        if (!task) {
            return res.status(404).json({ error: "Tarea no encontrada" });
        }

        const updateData = {};
        if (title !== undefined) updateData.title = title;
        if (description !== undefined) updateData.description = description;
        if (priority !== undefined) updateData.priority = priority;
        if (dueDate !== undefined) updateData.dueDate = dueDate ? new Date(dueDate) : null;
        if (completed !== undefined) updateData.completed = completed;
        if (categoryId !== undefined) updateData.categoryId = categoryId;

        const updatedTask = await prisma.task.update({
            where: {
                id: parseInt(id)
            },
            data: updateData,
            include: {
                category: true
            }
        });

        res.status(200).json(updatedTask);
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Error actualizando la tarea" });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const task = await prisma.task.findFirst({
            where: {
                id: parseInt(id),
                userId: req.userId
            }
        });

        if (!task) {
            return res.status(404).json({ error: "Tarea no encontrada" });
        }

        await prisma.task.delete({
            where: {
                id: parseInt(id)
            }
        });

        res.status(200).json({ message: "Tarea eliminada correctamente" });
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Error eliminando la tarea" });
    }
});

export default router;