function Topbar({ searchTerm, onSearchChange }) {
  return (
    <header className="w-full bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="text-lg font-bold text-gray-800">
        TaskTracker
      </div>

      <div className="flex-1 max-w-md mx-6">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks..."
          className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
        />
      </div>

      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold">
          D
        </div>
        <span className="text-sm font-medium text-gray-700">Darshana</span>
      </div>
    </header>
  )
}

export default Topbar