
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardCheck,
  BookOpen,
  FileText,
  Award,
  Megaphone,
  UserRound,
  Settings,
  LogOut,
  GraduationCap,
} from 'lucide-react'

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Timetable', icon: CalendarDays },
  { name: 'Attendance', icon: ClipboardCheck },
  { name: 'Assignments', icon: BookOpen },
  { name: 'Internal Marks', icon: FileText },
  { name: 'Achievements', icon: Award },
  { name: 'Announcements', icon: Megaphone },
]

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[#172B46] text-white flex flex-col">
      <div className="h-20 px-6 flex items-center gap-3 border-b border-white/10">
        <div className="bg-white rounded-xl p-2">
          <GraduationCap className="text-[#172B46]" size={25} />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-wide">
            MeridianDesk
          </h1>
          <p className="text-xs text-slate-400">
            Department Management
          </p>
        </div>
      </div>

      <div className="px-5 pt-7 pb-3">
        <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold">
          Main Menu
        </p>
      </div>

      <nav className="px-3 flex-1 space-y-1">
        {menuItems.map((item, index) => {
          const Icon = item.icon

          return (
            <button
              key={item.name}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                index === 0
                  ? 'bg-[#294663] text-white'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon size={19} />
              {item.name}
            </button>
          )
        })}
      </nav>

      <div className="p-3 border-t border-white/10 space-y-1">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-300 hover:bg-white/10 rounded-lg">
          <UserRound size={19} />
          My Profile
        </button>

        <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-300 hover:bg-white/10 rounded-lg">
          <Settings size={19} />
          Settings
        </button>

        <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-300 hover:bg-white/10 rounded-lg">
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
