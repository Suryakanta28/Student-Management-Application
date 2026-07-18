import React, { useState } from 'react'

const navItems = [
  { label: 'Dashboard', icon: '🏠' },
  { label: 'Students', icon: '🎓' },
  { label: 'Attendance', icon: '🗓️' },
  { label: 'Grades', icon: '📊' },
  { label: 'Settings', icon: '⚙️' },
]

const studentDetails = {
  name: 'Aisha Khan',
  id: 'STU-1024',
  program: 'Computer Science',
  year: '3rd Year',
  email: 'aisha.khan@example.com',
  attendance: '95%',
  gpa: '3.95',
}

const studentList = [
  { id: 'STU-1024', name: 'Aisha Khan', program: 'Computer Science', year: '3rd Year', attendance: '95%', gpa: '3.95', status: 'Active' },
  { id: 'STU-1041', name: 'Rahul Mehta', program: 'Business', year: '2nd Year', attendance: '89%', gpa: '3.88', status: 'Active' },
  { id: 'STU-1087', name: 'Sofia Patel', program: 'Design', year: '3rd Year', attendance: '92%', gpa: '3.82', status: 'Active' },
  { id: 'STU-1120', name: 'Sameer Ali', program: 'Mathematics', year: '1st Year', attendance: '97%', gpa: '3.76', status: 'Active' },
  { id: 'STU-1155', name: 'Neha Sharma', program: 'Physics', year: '4th Year', attendance: '90%', gpa: '3.69', status: 'Active' },
]

const stats = [
  { label: 'Students', value: '1,280' },
  { label: 'Classes', value: '18' },
  { label: 'Avg GPA', value: '3.74' },
]

const features = [
  { title: 'Student profiles', description: 'Keep data for every learner in one place.' },
  { title: 'Attendance tracking', description: 'Monitor attendance with a single dashboard.' },
  { title: 'Grade overview', description: 'View academic performance at a glance.' },
]

const App = () => {
  const [activePage, setActivePage] = useState('Dashboard')

  const renderPageContent = () => {
    if (activePage === 'Students') {
      return (
        <section className="rounded-[32px] border border-white/10 bg-slate-900/80 p-10 shadow-2xl shadow-black/30 backdrop-blur-xl">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Students</p>
                <h2 className="text-3xl font-semibold text-white">All registered students</h2>
                <p className="mt-2 text-sm text-slate-400">Review the full student roster with program, year, attendance, and GPA.</p>
              </div>
              <button className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400">
                Add student
              </button>
            </div>
            <div className="overflow-x-auto rounded-3xl border border-white/10 bg-slate-950/70">
              <table className="min-w-full divide-y divide-white/10 text-sm text-slate-200">
                <thead className="bg-slate-900/90 text-left text-xs uppercase tracking-[0.2em] text-slate-400">
                  <tr>
                    <th className="px-4 py-4">ID</th>
                    <th className="px-4 py-4">Name</th>
                    <th className="px-4 py-4">Program</th>
                    <th className="px-4 py-4">Year</th>
                    <th className="px-4 py-4">Attendance</th>
                    <th className="px-4 py-4">GPA</th>
                    <th className="px-4 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {studentList.map((student) => (
                    <tr key={student.id} className="border-b border-white/5 hover:bg-slate-900/70">
                      <td className="px-4 py-4 font-medium text-white">{student.id}</td>
                      <td className="px-4 py-4">{student.name}</td>
                      <td className="px-4 py-4">{student.program}</td>
                      <td className="px-4 py-4">{student.year}</td>
                      <td className="px-4 py-4">{student.attendance}</td>
                      <td className="px-4 py-4">{student.gpa}</td>
                      <td className="px-4 py-4 text-emerald-300">{student.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )
    }

    const pageTitle = activePage === 'Dashboard' ? 'Dashboard' : activePage
    const pageDescription =
      activePage === 'Dashboard'
        ? 'The main student dashboard with key stats and recent academic insights.'
        : 'Review the student system and quick actions for attendance and grades.'

    return (
      <>
        <section className="rounded-[32px] border border-white/10 bg-slate-900/80 p-10 shadow-2xl shadow-black/30 backdrop-blur-xl">
          <div className="max-w-3xl space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">{pageTitle}</p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Manage students and academic progress in one dashboard.</h1>
            <p className="text-base leading-7 text-slate-300 sm:text-lg">{pageDescription}</p>

            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="rounded-3xl bg-slate-950/80 p-5 shadow-xl shadow-black/20">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-[28px] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
              <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
              <p className="mt-3 text-sm text-slate-400">{feature.description}</p>
            </div>
          ))}
        </section>
      </>
    )
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),_transparent_35%),linear-gradient(135deg,_#04101d_0%,_#0f172a_100%)] text-slate-100">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-10 sm:px-6 lg:px-8 xl:grid-cols-[280px_1fr]">
        <aside className="rounded-[32px] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
          <div className="mb-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-500/20 text-2xl">🎓</div>
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Student manager</p>
                <h2 className="text-xl font-semibold text-white">EduAdmin</h2>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Active student</p>
              <p className="mt-3 text-lg font-semibold text-white">{studentDetails.name}</p>
              <p className="text-sm text-slate-400">{studentDetails.program}</p>
            </div>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => setActivePage(item.label)}
                className={`flex w-full items-center gap-3 rounded-3xl border px-4 py-3 text-left text-sm transition ${
                  activePage === item.label
                    ? 'border-sky-500 bg-slate-950 text-white'
                    : 'border-white/10 bg-slate-950/70 text-slate-200 hover:border-sky-500/30 hover:bg-slate-900'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-8 rounded-3xl border border-white/10 bg-slate-950/70 p-5">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Student details</p>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div className="flex justify-between">
                <span>ID</span>
                <span className="font-semibold text-white">{studentDetails.id}</span>
              </div>
              <div className="flex justify-between">
                <span>Program</span>
                <span className="font-semibold text-white">{studentDetails.program}</span>
              </div>
              <div className="flex justify-between">
                <span>Year</span>
                <span className="font-semibold text-white">{studentDetails.year}</span>
              </div>
              <div className="flex justify-between">
                <span>Email</span>
                <span className="font-semibold text-white">{studentDetails.email}</span>
              </div>
              <div className="flex justify-between">
                <span>Attendance</span>
                <span className="font-semibold text-emerald-300">{studentDetails.attendance}</span>
              </div>
              <div className="flex justify-between">
                <span>GPA</span>
                <span className="font-semibold text-sky-300">{studentDetails.gpa}</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="space-y-6">{renderPageContent()}</main>
      </div>
    </div>
  )
}

export default App