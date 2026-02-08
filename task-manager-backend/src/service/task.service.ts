import { prisma } from '../lib/prisma.js';

export const TaskService = {
  getTaskAll: () => prisma.task.findMany({ include: { author: true } }),
  getUserAll: () => prisma.user.findMany(),
  
  getTaskById: (id: number) => prisma.task.findUnique({ where: { id } }),
  getTaskByUserId: (userId: number) => prisma.task.findMany({ where: { userId } }),
  getUserById: (id: number) => prisma.user.findUnique({ where: { id } }),
  
  createTask: (data: { title: string; description?: string, userId: number }) => {
    return prisma.task.create({ data });
  },  
  deleteTask: (id: number) => {
    return prisma.task.delete({ where: { id: Number(id) } });
  },
  toggleTask: (id: number, completed: boolean) => {
    return prisma.task.update({ where: { id: Number(id) }, data: { completed } });
  },
  createUser: (data: { name: string; email: string }) => {
    return prisma.user.create({ data });
  },
  updateUser: (id: number, name: string) => {
    return prisma.user.update({ where: { id: Number(id) }, data: { name } });
  },
  deleteUser: (id: number) => {
    return prisma.user.delete({ where: { id: Number(id) } });
  },
};