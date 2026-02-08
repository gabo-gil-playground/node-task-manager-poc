import { useState } from 'react';
import { useMutation, useQuery } from '@apollo/client/react';
import { ADD_TASK, GET_TASKS, GET_USERS } from '../api/queries';
import { toast } from 'react-hot-toast';
import { Plus, UserPlus } from 'lucide-react';

interface User {
  id: string;
  name: string;
}

interface GetUsersData {
  users: User[];
}

export const AddTaskForm = () => {
  const [title, setTitle] = useState('');
  const [selectedUserId, setSelectedUserId] = useState('');

  const { data: usersData } = useQuery<GetUsersData>(GET_USERS);

  const [addTask, { loading }] = useMutation(ADD_TASK, {
    refetchQueries: [{ query: GET_TASKS }],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !selectedUserId) {
      toast.error('Please, write a task´s title and select an user');
      return;
    }

    try {
      await addTask({
        variables: {
          title,
          userId: Number(selectedUserId)
        }
      });
      setTitle('');
      setSelectedUserId('');
      toast.success('Task assigned successfully');
    } catch (err) {
      toast.error('Error creating task');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white rounded-[2.5rem] shadow-inner border border-slate-100 space-y-3">
      <div className="flex flex-col md:flex-row gap-3">
        <input
          type="text"
          placeholder="What´s next?..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 bg-slate-50 px-6 py-4 rounded-3xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium"
        />

        <div className="relative flex items-center">
          <UserPlus className="absolute left-4 w-5 h-5 text-slate-400" />
          <select
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.target.value)}
            className="appearance-none bg-slate-50 pl-12 pr-10 py-4 rounded-3xl text-slate-600 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer hover:bg-slate-100 transition-all"
          >
            <option value="">Assign to...</option>
            {usersData?.users.map((user: any) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-3xl transition-all active:scale-95 shadow-lg shadow-indigo-200 disabled:opacity-50"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </form>
  );
};