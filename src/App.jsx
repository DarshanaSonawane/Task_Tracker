import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import AddTaskButton from './components/AddTaskButton'
import TaskList from './components/TaskList'
import TaskModal from './components/TaskModal'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Task 1', status: 'Pending', description: '', important: false },
    { id: 2, title: 'Task 2', status: 'Completed', description: '', important: true },
    { id: 3, title: 'Task 3', status: 'Pending', description: '', important: false },
  ])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [activePage, setActivePage] = useState('Dashboard')

  const handleAddClick = () => {
    setEditingTask(null)
    setIsModalOpen(true)
  }

  const handleEditClick = (id) => {
    const task = tasks.find((t) => t.id === id)
    setEditingTask(task)
    setIsModalOpen(true)
  }

  const handleSaveTask = (taskData) => {
    if (editingTask) {
      setTasks(tasks.map((t) => (t.id === taskData.id ? taskData : t)))
    } else {
      setTasks([...tasks, taskData])
    }
  }

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const handleToggleImportant = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, important: !task.important } : task
      )
    )
  }

  const filteredTasks = tasks
    .filter((task) => task.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((task) => (activePage === 'Important' ? task.important : true))

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <Sidebar activePage={activePage} onPageChange={setActivePage} />
      <div className="flex-1 flex flex-col">
        <Topbar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

        <main className="flex-1 p-6">
          {activePage === 'Settings' ? (
            <div className="text-gray-600">
              <h2 className="text-xl font-semibold mb-2">Settings</h2>
              <p>Settings page coming soon.</p>
            </div>
          ) : (
            <>
              <AddTaskButton onClick={handleAddClick} />
              <TaskList
                tasks={filteredTasks}
                onEdit={handleEditClick}
                onDelete={handleDelete}
                onToggleImportant={handleToggleImportant}
              />
            </>
          )}
        </main>
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        editingTask={editingTask}
      />
    </div>
  )
}

export default App