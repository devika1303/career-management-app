
import { BrowserRouter, Routes, Route, Navigate } from 'react-router'

import Dashboard from './pages/Dashboard'
import JobTracker from './pages/JobTracker'
import ResumeBuilder from './pages/ResumeBuilder'
import InterviewPrep from './pages/InterviewPrep'

import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col sm:flex-row min-h-screen bg-gray-100">

        <Sidebar />

        <div className="flex-1 min-w-0">
          <Header />

          <main className="p-4 sm:p-5 lg:p-6">
            <Routes>
              <Route
                path="/"
                element={<Navigate to="/dashboard" replace />}
              />

              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/jobs" element={<JobTracker />} />
              <Route path="/resume" element={<ResumeBuilder />} />
              <Route path="/interview" element={<InterviewPrep />} />
            </Routes>
          </main>
        </div>

      </div>
    </BrowserRouter>
  )
}

export default App