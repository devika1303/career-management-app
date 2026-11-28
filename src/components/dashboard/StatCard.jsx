
function StatCard({ title, value, description, icon: Icon, color }) {
  return (
    <div className="
      min-w-0 bg-white
      p-4 sm:p-5
      rounded-xl border border-gray-200 shadow-sm
      hover:shadow-md transition-shadow duration-200
    ">

      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-gray-500 leading-5">
          {title}
        </p>

        <div className={`p-2 rounded-lg shrink-0 ${color}`}>
          <Icon size={20} />
        </div>
      </div>

      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-4">
        {value}
      </h2>

      <p className="text-xs sm:text-sm text-gray-500 mt-2">
        {description}
      </p>

    </div>
  )
}

export default StatCard