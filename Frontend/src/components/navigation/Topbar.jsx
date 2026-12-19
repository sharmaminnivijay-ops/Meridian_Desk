
import { Bell, Search, ChevronDown } from 'lucide-react'

function Topbar() {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          Student Portal
        </h2>
        <p className="text-xs text-slate-500">
          Acropolis Institute of Technology and Research
        </p>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center bg-slate-100 rounded-lg px-3 py-2">
          <Search size={17} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none px-2 text-sm w-36"
          />
        </div>

        <button className="relative text-slate-600 hover:text-blue-900">
          <Bell size={21} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-teal-500 rounded-full" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#E5EDF6] text-[#172B46] flex items-center justify-center font-semibold">
            SY
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Student Name
            </p>
            <p className="text-xs text-slate-500">
              ECACT · Student
            </p>
          </div>

          <ChevronDown size={16} className="text-slate-500" />
        </div>
      </div>
    </header>
  )
}

export default Topbar
