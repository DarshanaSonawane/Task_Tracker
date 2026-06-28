import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import AddTaskButton from './components/AddTaskButton'
import TaskList from './components/TaskList'
import TaskModal from './components/TaskModal'
import * as api from './api'

function App() {
  const [tasks, setTasks] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [activePage, setActivePage] = useState('Dashboard')
  const [loading, setLoading] = useState(true)

  // Fetch tasks from backend on first load
  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      const res = await api.getTasks()
      setTasks(res.data)
    } catch (err) {
      console.error('Error fetching tasks:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddClick = () => {
    setEditingTask(null)
    setIsModalOpen(true)
  }

  const handleEditClick = (id) => {
    const task = tasks.find((t) => t._id === id)
    setEditingTask(task)
    setIsModalOpen(true)
  }

  const handleSaveTask = async (taskData) => {
    try {
      if (editingTask) {
        const res = await api.updateTask(editingTask._id, taskData)
        setTasks(tasks.map((t) => (t._id === editingTask._id ? res.data : t)))
      } else {
        const res = await api.createTask(taskData)
        setTasks([res.data, ...tasks])
      }
    } catch (err) {
      console.error('Error saving task:', err)
    }
  }

  const handleDelete = async (id) => {
    try {
      await api.deleteTask(id)
      setTasks(tasks.filter((task) => task._id !== id))
    } catch (err) {
      console.error('Error deleting task:', err)
    }
  }

  const handleToggleImportant = async (id) => {
    const task = tasks.find((t) => t._id === id)
    try {
      const res = await api.updateTask(id, { important: !task.important })
      setTasks(tasks.map((t) => (t._id === id ? res.data : t)))
    } catch (err) {
      console.error('Error updating task:', err)
    }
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
          ) : loading ? (
            <p className="text-gray-500">Loading tasks...</p>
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