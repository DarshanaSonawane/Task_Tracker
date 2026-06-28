function AddTaskButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg mb-6 transition flex items-center justify-center gap-2"
    >
      <span className="text-lg">+</span>
      Add Task
    </button>
  )
}

export default AddTaskButton