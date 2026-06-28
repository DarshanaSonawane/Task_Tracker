function Sidebar({ activePage, onPageChange }) {
  const menuItems = [
    { icon: "🏠", label: "Dashboard" },
    { icon: "📋", label: "Tasks" },
    { icon: "⭐", label: "Important" },
    { icon: "⚙️", label: "Settings" },
  ]

  return (
    <aside className="w-60 h-screen bg-white border-r border-gray-200 p-4 flex flex-col gap-2">
      <h2 className="text-xl font-bold mb-6 px-2">CollEdge Connect</h2>
      {menuItems.map((item) => (
        <button
          key={item.label}
          onClick={() => onPageChange(item.label)}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-left transition ${
            activePage === item.label
              ? 'bg-blue-50 text-blue-700 font-semibold'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <span className="text-lg">{item.icon}</span>
          <span className="font-medium">{item.label}</span>
        </button>
      ))}
    </aside>
  )
}

export default Sidebar