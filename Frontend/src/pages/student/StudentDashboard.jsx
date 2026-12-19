
import {
  CalendarDays,
  ClipboardCheck,
  BookOpen,
  Bell,
  Clock,
} from 'lucide-react'

const stats = [
  {
    title: 'Attendance',
    value: '85%',
    description: 'Overall attendance',
    icon: ClipboardCheck,
  },
  {
    title: 'Assignments',
    value: '04',
    description: 'Pending submissions',
    icon: BookOpen,
  },
  {
    title: 'Notifications',
    value: '03',
    description: 'Unread notifications',
    icon: Bell,
  },
  {
    title: 'Classes Today',
    value: '06',
    description: 'Scheduled classes',
    icon: CalendarDays,
  },
]

function StudentDashboard() {
  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Welcome back!
        </h1>
        <p className="text-slate-500 mt-1">
          Here's an overview of your academic activities.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.title}
              className="bg-white p-6 rounded-xl border border-slate-200"
            >
              <div className="flex justify-between items-center">
                <p className="text-sm text-slate-500">
                  {item.title}
                </p>

                <div className="p-2 bg-blue-50 text-blue-900 rounded-lg">
                  <Icon size={21} />
                </div>
              </div>

              <h2 className="text-3xl font-bold text-slate-800 mt-4">
                {item.value}
              </h2>

              <p className="text-xs text-slate-500 mt-2">
                {item.description}
              </p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        <div className="xl:col-span-2 bg-white p-6 rounded-xl border border-slate-200">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-semibold text-lg text-slate-800">
              Today's Schedule
            </h2>
            <CalendarDays size={20} className="text-slate-500" />
          </div>

          <div className="space-y-4">
            {[
              ['09:00 AM', 'Digital Electronics', 'Room 204'],
              ['11:00 AM', 'Communication Systems', 'Room 301'],
              ['01:00 PM', 'Electronic Devices Lab', 'Lab 02'],
            ].map(([time, subject, room]) => (
              <div
                key={subject}
                className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg"
              >
                <Clock size={19} className="text-blue-900" />

                <div className="flex-1">
                  <p className="font-medium text-slate-800 text-sm">
                    {subject}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {room}
                  </p>
                </div>

                <span className="text-xs font-medium text-slate-600">
                  {time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200">
          <h2 className="font-semibold text-lg text-slate-800 mb-5">
            Recent Updates
          </h2>

          <div className="space-y-5">
            <div>
              <p className="text-sm font-medium text-slate-800">
                Assignment Reminder
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Submit your pending assignment.
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-800">
                Timetable Update
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Check the updated class schedule.
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-800">
                Department Notice
              </p>
              <p className="text-xs text-slate-500 mt-1">
                A new department announcement is available.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default StudentDashboard
