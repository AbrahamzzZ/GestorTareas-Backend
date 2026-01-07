const prisma = require('../models/prisma');

const getTasks = async (req, res) => {
  try {
    const userId = req.user.id;

    const tasks = await prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    res.json(tasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error al obtener tareas'
    });
  }
};

const createTask = async (req, res) => {
  try {
    const userId = req.user.id;
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({
        message: 'El título es obligatorio'
      });
    }

    const task = await prisma.task.create({
      data: {
        title,
        userId
      }
    });

    res.status(201).json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error al crear tarea'
    });
  }
};

const updateTask = async (req, res) => {
  try {
    const userId = req.user.id;
    const taskId = parseInt(req.params.id);
    const { completed } = req.body;

    const task = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId
      }
    });

    if (!task) {
      return res.status(404).json({
        message: 'Tarea no encontrada'
      });
    }

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: { completed }
    });

    res.json(updatedTask);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error al actualizar tarea'
    });
  }
};

const deleteTask = async (req, res) => {
  try {
    const userId = req.user.id;
    const taskId = parseInt(req.params.id);

    const task = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId
      }
    });

    if (!task) {
      return res.status(404).json({
        message: 'Tarea no encontrada'
      });
    }

    await prisma.task.delete({
      where: { id: taskId }
    });

    res.json({
      message: 'Tarea eliminada'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error al eliminar tarea'
    });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};