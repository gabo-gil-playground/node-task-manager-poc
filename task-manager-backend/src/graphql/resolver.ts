import { TaskService } from '../service/task.service.js';

export const resolvers = {
  Query: {
    tasks: () => TaskService.getTaskAll(),
    users: () => TaskService.getUserAll(),
  },
  Mutation: {
    createTask: (_: any, args: { input: { title: string; description?: string; userId: number } }) =>
      TaskService.createTask(args.input),
    deleteTask: (_: any, args: { id: number }) =>
      TaskService.deleteTask(args.id),
    toggleTask: (_: any, args: { id: number; completed: boolean }) =>
      TaskService.toggleTask(args.id, args.completed),
    createUser: (_: any, args: { name: string; email: string }) =>
      TaskService.createUser(args),
    updateUser: (_: any, args: { id: number; name: string }) =>
      TaskService.updateUser(args.id, args.name),
    deleteUser: (_: any, args: { id: number }) =>
      TaskService.deleteUser(args.id),
  },
  Task: {
    author: (parent: { userId: number }) => TaskService.getUserById(parent.userId),
  },
  User: {
    tasks: (parent: { id: number }) => TaskService.getTaskByUserId(parent.id),
  },
};