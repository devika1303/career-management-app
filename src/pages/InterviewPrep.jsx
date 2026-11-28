
import { useState, useEffect } from 'react'
import {
  BookOpen,
  CheckCircle,
  Circle,
  Pencil,
  Save,
  X,
  Trash2
} from 'lucide-react'

import { useAuth } from '../context/AuthContext'
import AuthModal from '../components/auth/AuthModal'

function InterviewPrep() {
  const { user, isLoggedIn } = useAuth()

  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedQuestion, setSelectedQuestion] = useState(null)
  const [answer, setAnswer] = useState('')
  const [showAuthModal, setShowAuthModal] = useState(false)

  // Separate storage for Guest Mode and each account
  const accountKey =
    isLoggedIn && user?.email
      ? encodeURIComponent(user.email.toLowerCase())
      : 'guest'

  const storageKey = `careerOS_interviewAnswers_${accountKey}`

  // Load saved answers
  const [savedAnswers, setSavedAnswers] = useState({})
  const [loadedAccountKey, setLoadedAccountKey] = useState(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      setSavedAnswers(saved ? JSON.parse(saved) : {})
    } catch {
      setSavedAnswers({})
    }

    setLoadedAccountKey(accountKey)
  }, [accountKey, storageKey])

  // Save answers only for logged-in users
  useEffect(() => {
    if (!isLoggedIn || loadedAccountKey !== accountKey) return

    localStorage.setItem(
      storageKey,
      JSON.stringify(savedAnswers)
    )
  }, [savedAnswers, storageKey, isLoggedIn, accountKey, loadedAccountKey])

  // Interview questions
  const questions = [
    { id: 1, category: 'HTML', question: 'What is HTML?' },
    { id: 2, category: 'HTML', question: 'What are semantic HTML elements?' },
    { id: 3, category: 'HTML', question: 'What is the difference between div and span?' },
    { id: 4, category: 'HTML', question: 'What are HTML attributes?' },
    { id: 5, category: 'HTML', question: 'What is the purpose of the alt attribute?' },

    { id: 6, category: 'CSS', question: 'What is CSS?' },
    { id: 7, category: 'CSS', question: 'What is the CSS box model?' },
    { id: 8, category: 'CSS', question: 'What is the difference between margin and padding?' },
    { id: 9, category: 'CSS', question: 'What is Flexbox?' },
    { id: 10, category: 'CSS', question: 'What is CSS Grid?' },

    { id: 11, category: 'JavaScript', question: 'What is JavaScript?' },
    { id: 12, category: 'JavaScript', question: 'What is the difference between let, const and var?' },
    { id: 13, category: 'JavaScript', question: 'What is an arrow function?' },
    { id: 14, category: 'JavaScript', question: 'What is the difference between == and ===?' },
    { id: 15, category: 'JavaScript', question: 'What is an array?' },

    { id: 16, category: 'React', question: 'What is React?' },
    { id: 17, category: 'React', question: 'What are components in React?' },
    { id: 18, category: 'React', question: 'What are props in React?' },
    { id: 19, category: 'React', question: 'What is useState?' },
    { id: 20, category: 'React', question: 'What is useEffect?' },

    { id: 21, category: 'HR', question: 'Tell me about yourself.' },
    { id: 22, category: 'HR', question: 'What are your strengths?' },
    { id: 23, category: 'HR', question: 'Why should we hire you?' },
    { id: 24, category: 'HR', question: 'What are your career goals?' },
    { id: 25, category: 'HR', question: 'Why do you want to join our company?' }
  ]

  const categories = ['All', 'HTML', 'CSS', 'JavaScript', 'React', 'HR']

  // Filter questions by category
  const filteredQuestions =
    selectedCategory === 'All'
      ? questions
      : questions.filter(
          question => question.category === selectedCategory
        )

  // Count completed answers
  const completedCount = Object.keys(savedAnswers).length

  // Open answer editor
  const handleOpenQuestion = question => {
    setSelectedQuestion(question)
    setAnswer(savedAnswers[question.id] || '')
  }

  // Save answer
  const handleSaveAnswer = () => {
    if (!answer.trim() || !selectedQuestion) return

    // Ask guest to log in before saving
    if (!isLoggedIn) {
      setShowAuthModal(true)
      return
    }

    setSavedAnswers(previousAnswers => ({
      ...previousAnswers,
      [selectedQuestion.id]: answer.trim()
    }))

    setSelectedQuestion(null)
    setAnswer('')
  }

  // Close answer editor
  const handleCloseEditor = () => {
    setSelectedQuestion(null)
    setAnswer('')
  }

  // Delete saved answer
  const handleDeleteAnswer = () => {
    if (!selectedQuestion || !isLoggedIn) return

    const shouldDelete = window.confirm(
      'Are you sure you want to delete this answer?'
    )

    if (!shouldDelete) return

    setSavedAnswers(previousAnswers => {
      const updatedAnswers = { ...previousAnswers }
      delete updatedAnswers[selectedQuestion.id]
      return updatedAnswers
    })

    setSelectedQuestion(null)
    setAnswer('')
  }

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Interview Preparation
        </h1>

        <p className="text-gray-500 mt-1">
          Prepare and save your interview answers.
        </p>
      </div>

      {/* Guest Mode Message */}
      {!isLoggedIn && (
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
          <p className="text-sm text-blue-700">
            You can explore all interview questions in Guest Mode.
            Log in or sign up to save your answers and track your progress.
          </p>
        </div>
      )}

      {/* Preparation Progress */}
      <div className="bg-white p-5 rounded-xl border border-gray-200">

        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold text-gray-700">
            Preparation Progress
          </h2>

          <span className="text-blue-600 font-semibold">
            {completedCount}/{questions.length} Completed
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{
              width: `${(completedCount / questions.length) * 100}%`
            }}
          />
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => {
              setSelectedCategory(category)
              handleCloseEditor()
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              selectedCategory === category
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-100'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Questions List */}
      <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-200">

        {filteredQuestions.map(question => (
          <div key={question.id}>

            {/* Individual Question */}
            <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">

              <div className="flex items-start gap-3">

                {savedAnswers[question.id] ? (
                  <CheckCircle
                    className="text-green-500 mt-1"
                    size={20}
                  />
                ) : (
                  <Circle
                    className="text-gray-400 mt-1"
                    size={20}
                  />
                )}

                <div>
                  <p className="text-xs text-blue-600 font-medium">
                    {question.category}
                  </p>

                  <p className="font-medium text-gray-800">
                    {question.question}
                  </p>
                </div>

              </div>

              <button
                onClick={() => handleOpenQuestion(question)}
                className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 text-sm font-medium"
              >
                {savedAnswers[question.id] ? (
                  <>
                    <Pencil size={16} />
                    Edit
                  </>
                ) : (
                  <>
                    <BookOpen size={16} />
                    Answer
                  </>
                )}
              </button>

            </div>

            {/* Answer Editor */}
            {selectedQuestion?.id === question.id && (
              <div className="p-5 bg-blue-50 border-t-2 border-blue-500">

                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm text-blue-600 font-medium">
                      {question.category}
                    </p>

                    <h2 className="text-lg font-semibold text-gray-800">
                      {question.question}
                    </h2>
                  </div>

                  <button
                    onClick={handleCloseEditor}
                    className="text-gray-500 hover:text-red-500"
                  >
                    <X size={20} />
                  </button>
                </div>

                <textarea
                  value={answer}
                  onChange={event => setAnswer(event.target.value)}
                  placeholder="Write your interview answer here..."
                  rows={5}
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500 resize-y bg-white"
                />

                <div className="flex flex-wrap justify-end gap-3 mt-4">

                  <button
                    onClick={handleCloseEditor}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100"
                  >
                    Cancel
                  </button>

                  {isLoggedIn && savedAnswers[question.id] && (
                    <button
                      onClick={handleDeleteAnswer}
                      className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                    >
                      <Trash2 size={16} />
                      Delete Answer
                    </button>
                  )}

                  <button
                    onClick={handleSaveAnswer}
                    disabled={!answer.trim()}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                  >
                    <Save size={16} />
                    Save Answer
                  </button>

                </div>
              </div>
            )}

          </div>
        ))}

      </div>

      {/* Login / Signup Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />

    </div>
  )
}

export default InterviewPrep