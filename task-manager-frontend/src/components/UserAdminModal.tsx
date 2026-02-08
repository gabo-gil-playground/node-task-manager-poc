import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client/react';
import {
  GET_USERS,
  CREATE_USER,
  UPDATE_USER,
  DELETE_USER,
  GET_TASKS,
} from '../api/queries';
import { Modal } from './Modal';
import { toast } from 'react-hot-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';

export interface User {
  id: string;
  name: string;
  email: string;
}

interface GetUsersData {
  users: User[];
}

interface UserAdminModalProps {
  open: boolean;
  onClose: () => void;
}

export const UserAdminModal = ({ open, onClose }: UserAdminModalProps) => {
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [addName, setAddName] = useState('');
  const [addEmail, setAddEmail] = useState('');
  const [editName, setEditName] = useState('');

  const { data, loading } = useQuery<GetUsersData>(GET_USERS, {
    skip: !open,
  });

  const refetchUsersAndTasks = [
    { query: GET_USERS },
    { query: GET_TASKS },
  ];

  const [createUser, { loading: creating }] = useMutation(CREATE_USER, {
    refetchQueries: refetchUsersAndTasks,
  });

  const [updateUser, { loading: updating }] = useMutation(UPDATE_USER, {
    refetchQueries: refetchUsersAndTasks,
  });

  const [deleteUser] = useMutation(DELETE_USER, {
    refetchQueries: refetchUsersAndTasks,
  });

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addName.trim() || !addEmail.trim()) {
      toast.error('Name and email are mandatory');
      return;
    }
    try {
      await createUser({ variables: { name: addName.trim(), email: addEmail.trim() } });
      setAddName('');
      setAddEmail('');
      toast.success('User created');
    } catch (err) {
      toast.error('Create error - user has not been created');
    }
  };

  const handleStartEdit = (user: User) => {
    setEditingUser(user);
    setEditName(user.name);
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
    setEditName('');
  };

  const handleUpdateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser || !editName.trim()) return;
    try {
      await updateUser({
        variables: { id: editingUser.id, name: editName.trim() },
      });
      setEditingUser(null);
      setEditName('');
      toast.success('User updated');
    } catch (err) {
      toast.error('Update error - user has not been updated');
    }
  };

  const handleDeleteUser = async (user: User) => {
    if (!window.confirm(`Remove ${user.name}?`)) return;
    try {
      await deleteUser({ variables: { id: user.id } });
      if (editingUser?.id === user.id) handleCancelEdit();
      toast.success('User deleted');
    } catch (err) {
      toast.error('Delete error - user has not been deleted');
    }
  };

  const users = data?.users ?? [];

  return (
    <Modal open={open} onClose={onClose} title="User Management">
      <div className="space-y-6">
        {}
        <form onSubmit={handleAddUser} className="flex flex-wrap gap-3 items-end p-4 bg-slate-50 rounded-2xl">
          <input
            type="text"
            placeholder="Name"
            value={addName}
            onChange={(e) => setAddName(e.target.value)}
            className="flex-1 min-w-[120px] bg-white px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          />
          <input
            type="email"
            placeholder="Email"
            value={addEmail}
            onChange={(e) => setAddEmail(e.target.value)}
            className="flex-1 min-w-[160px] bg-white px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          />
          <button
            type="submit"
            disabled={creating}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" /> Add
          </button>
        </form>

        {}
        {loading ? (
          <div className="text-center py-8 text-slate-400 animate-pulse">Loading...</div>
        ) : (
          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Name</th>
                    <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Email</th>
                    <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider w-24 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                      <td className="px-4 py-3">
                        {editingUser?.id === user.id ? (
                          <form onSubmit={handleUpdateUser} className="flex gap-2 items-center">
                            <input
                              type="text"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className="flex-1 bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-sm"
                              autoFocus
                            />
                            <button type="submit" disabled={updating} className="text-indigo-600 hover:text-indigo-700 text-sm font-medium disabled:opacity-50">
                              Save
                            </button>
                            <button type="button" onClick={handleCancelEdit} className="text-slate-500 hover:text-slate-700 text-sm">
                              Cancel
                            </button>
                          </form>
                        ) : (
                          <span className="font-medium text-slate-700">{user.name}</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-slate-500 text-sm">{user.email}</td>
                      <td className="px-4 py-3 text-right">
                        {editingUser?.id !== user.id && (
                          <div className="flex justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => handleStartEdit(user)}
                              className="p-2 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                              aria-label="Update"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteUser(user)}
                              className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                              aria-label="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {users.length === 0 && (
              <div className="py-8 text-center text-slate-400 text-sm">We don't have any User. Please create a new one.</div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};
