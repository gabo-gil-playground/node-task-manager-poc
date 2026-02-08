import { TaskList } from './components/TaskList';
import { AddTaskForm } from './components/AddTaskForm';
import { Toaster } from 'react-hot-toast';
import { LayoutGrid } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-100 via-slate-50 to-white py-10 px-4">
      <Toaster />
      
      <div className="max-w-2xl mx-auto space-y-8">
        {}
        <header className="flex items-center justify-between bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-white shadow-sm">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-600 p-3 rounded-2xl shadow-indigo-200 shadow-lg">
              <LayoutGrid className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-800 tracking-tight">TaskFlow</h1>
              <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest">Workspace 2026</p>
            </div>
          </div>
        </header>

        <main className="space-y-6">
          <AddTaskForm />
          <TaskList />
        </main>
      </div>
    </div>
  );
}
export default App;