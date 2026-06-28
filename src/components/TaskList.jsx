import TaskItem from './TaskItem'

function TaskList({ tasks, onEdit, onDelete, onToggleImportant }) {
  if (tasks.length === 0) {
    return <p className="text-gray-500 text-sm">No tasks yet. Add one above!</p>
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleImportant={onToggleImportant}
        />
      ))}
    </div>
  )
}

export default TaskList