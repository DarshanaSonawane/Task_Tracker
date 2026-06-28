function TaskItem({ task, onEdit, onDelete, onToggleImportant }) {
  const isCompleted = task.status === 'Completed'

  return (
    <div className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3 mb-3">
      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggleImportant(task._id)}
          className="text-lg"
          title="Mark as important"
        >
          {task.important ? '⭐' : '☆'}
        </button>
        <span className="font-medium text-gray-800">{task.title}</span>
      </div>

      <div className="flex items-center gap-4">
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full ${
            isCompleted
              ? 'bg-green-100 text-green-700'
              : 'bg-yellow-100 text-yellow-700'
          }`}
        >
          {task.status}
        </span>

        <button
          onClick={() => onEdit(task._id)}
          className="text-sm text-blue-600 hover:underline"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="text-sm text-red-600 hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default TaskItem