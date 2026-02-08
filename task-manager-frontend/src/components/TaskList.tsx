import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client/react';
import { GET_TASKS, TOGGLE_TASK, DELETE_TASK } from '../api/queries';
import { CheckCircle2, Circle, User2, Trash2, UserCog } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { UserAdminModal } from './UserAdminModal';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  author: {
    name: string;
  };
}

interface GetTasksData {
  tasks: Task[];
}

export const TaskList = () => {
  const [userModalOpen, setUserModalOpen] = useState(false);
  const { loading, data } = useQuery<GetTasksData>(GET_TASKS);
  const [toggleTask] = useMutation(TOGGLE_TASK);
  const [deleteTask] = useMutation(DELETE_TASK, {
    refetchQueries: [{ query: GET_TASKS }]
  });

  const handleToggle = async (id: string, currentStatus: boolean) => {
    try {
      await toggleTask({
        variables: { id, completed: !currentStatus },
      });
      toast.success(currentStatus ? 'Task reopened' : 'Task completed! 🎉');
    } catch (error) {
      toast.error('Update error');
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();

    if (window.confirm('Do you want to remove this task?')) {
      try {
        await deleteTask({ variables: { id } });
        toast.success('Task deleted');
      } catch (error) {
        toast.error('Delete error - task is not removed');
      }
    }
  };

  if (loading) return <div className="text-center py-10 animate-pulse text-slate-400">Loading...</div>;

  return (
    <div className="grid gap-4">
      {}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Task List</h2>
        <button
          type="button"
          onClick={() => setUserModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors font-medium text-sm"
          aria-label="User Management"
        >
          <UserCog className="w-5 h-5" />
          User Management
        </button>
      </div>

      <UserAdminModal open={userModalOpen} onClose={() => setUserModalOpen(false)} />

      {data?.tasks.map((task) => (
        <div key={task.id} className="group relative bg-white border border-slate-100 p-5 rounded-3xl transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-100 hover:-translate-y-1 flex items-center gap-5">
          {}
          <div onClick={() => handleToggle(task.id, task.completed)} className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${task.completed ? 'bg-emerald-50 text-emerald-500' : 'bg-slate-50 text-slate-300 group-hover:bg-indigo-50 group-hover:text-indigo-400'}`}>
             {task.completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
          </div>

          <div className="flex-1">
            <h3 className={`font-bold text-lg transition-all ${task.completed ? 'text-slate-300 line-through' : 'text-slate-700'}`}>
              {task.title}
            </h3>
            <div className="flex items-center gap-4 mt-1">
              <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-1 rounded-lg flex items-center gap-1">
                <User2 className="w-3 h-3" /> {task.author.name.toUpperCase()}
              </span>
            </div>
          </div>
          
          {}
          <button onClick={(e) => handleDelete(e, task.id)} className="opacity-0 group-hover:opacity-100 bg-slate-50 p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all">
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      ))}
    </div>
  );
};