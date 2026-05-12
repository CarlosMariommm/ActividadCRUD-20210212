import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Bell, HelpCircle } from 'lucide-react';
import { mockTasks } from '../data/mockData';
import Sidebar from '../components/Sidebar';
import KanbanColumn from '../components/KanbanColumn';
import CreateTaskModal from '../components/CreateTaskModal';

const DashboardScreen = () => {
  const [tasks, setTasks] = useState(mockTasks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [initialStatusForModal, setInitialStatusForModal] = useState('todo');

  const handleOpenModal = (status) => {
    setInitialStatusForModal(status);
    setIsModalOpen(true);
  };

  const handleSaveTask = (newTask) => {
    setTasks(prevTasks => [newTask, ...prevTasks]);
  };

  const handleDeleteTask = (taskId) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="flex h-screen bg-white"
    >
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-20 border-b border-gray-100 flex items-center justify-between px-8 bg-white z-10">
          <div className="flex items-center w-96 bg-gray-50 rounded-xl px-4 py-2 border border-gray-100">
            <Search size={18} className="text-gray-400 mr-2" />
            <input 
              type="text" 
              placeholder="Buscar" 
              className="bg-transparent border-none focus:outline-none text-sm w-full"
            />
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden border border-gray-200 cursor-pointer">
              <img src="https://imagenes.elpais.com/resizer/v2/UDOZZSXXI5G4NLYTNDW2YJNVZE.jpg?auth=eeef28496aa7fa6bba50ac8d571affde27754f96d7899924c5565116bd6b44d5&width=414" alt="User" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>
        
        <main className="flex-1 overflow-hidden flex flex-col p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Tus tareas</h1>
            <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900">
              <span>Esta mes</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>
          </div>
          
          <div className="flex-1 flex space-x-6 overflow-x-auto pb-4">
            <KanbanColumn title="Por hacer" status="todo" tasks={tasks} onAddTask={() => handleOpenModal('todo')} onDeleteTask={handleDeleteTask} />
            <KanbanColumn title="En proceso" status="in-progress" tasks={tasks} onAddTask={() => handleOpenModal('in-progress')} onDeleteTask={handleDeleteTask} />
            <KanbanColumn title="Terminadas" status="done" tasks={tasks} onAddTask={() => handleOpenModal('done')} onDeleteTask={handleDeleteTask} />
            <KanbanColumn title="Pasadas" status="past" tasks={tasks} onAddTask={() => handleOpenModal('past')} onDeleteTask={handleDeleteTask} />
          </div>
        </main>

        <CreateTaskModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onSave={handleSaveTask}
          initialStatus={initialStatusForModal}
        />
      </div>
    </motion.div>
  );
};

export default DashboardScreen;
