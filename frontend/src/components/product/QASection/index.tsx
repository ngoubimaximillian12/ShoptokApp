import { useState } from 'react'
import { HelpCircle, ThumbsUp, MessageCircle, Search } from 'lucide-react'
import Avatar from '@/components/common/Avatar'
import Button from '@/components/common/Button'
import { formatDate } from '@/utils/helpers'
import toast from 'react-hot-toast'

interface Question {
  id: string
  user: { name: string; avatar: string }
  question: string
  answer?: { text: string; user: string; timestamp: string }
  upvotes: number
  upvoted: boolean
  timestamp: string
}

export default function QASection({ productId }: { productId: string }) {
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: '1',
      user: { name: 'sarah_j', avatar: 'https://i.pravatar.cc/150?img=5' },
      question: 'Does this come with a warranty?',
      answer: {
        text: 'Yes! It comes with a 1-year manufacturer warranty covering all defects.',
        user: 'Seller',
        timestamp: '2024-01-15T11:00:00'
      },
      upvotes: 12,
      upvoted: false,
      timestamp: '2024-01-15T10:30:00'
    },
    {
      id: '2',
      user: { name: 'mike_chen', avatar: 'https://i.pravatar.cc/150?img=7' },
      question: 'What are the dimensions?',
      answer: {
        text: '15 x 10 x 5 inches. Perfect size for everyday use!',
        user: 'Seller',
        timestamp: '2024-01-14T15:00:00'
      },
      upvotes: 8,
      upvoted: false,
      timestamp: '2024-01-14T14:30:00'
    },
    {
      id: '3',
      user: { name: 'emma_wilson', avatar: 'https://i.pravatar.cc/150?img=9' },
      question: 'Is this compatible with iPhone 15?',
      upvotes: 5,
      upvoted: false,
      timestamp: '2024-01-14T12:00:00'
    }
  ])

  const [newQuestion, setNewQuestion] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [showAnswerForm, setShowAnswerForm] = useState<string | null>(null)
  const [answerText, setAnswerText] = useState('')

  const handleAskQuestion = () => {
    if (!newQuestion.trim()) return

    const question: Question = {
      id: Date.now().toString(),
      user: { name: 'you', avatar: 'https://i.pravatar.cc/150?img=1' },
      question: newQuestion,
      upvotes: 0,
      upvoted: false,
      timestamp: new Date().toISOString()
    }

    setQuestions([question, ...questions])
    setNewQuestion('')
    toast.success('Question posted!')
  }

  const handleUpvote = (id: string) => {
    setQuestions(questions.map(q => 
      q.id === id 
        ? { ...q, upvoted: !q.upvoted, upvotes: q.upvoted ? q.upvotes - 1 : q.upvotes + 1 }
        : q
    ))
  }

  const handleAnswerQuestion = (id: string) => {
    if (!answerText.trim()) return

    setQuestions(questions.map(q =>
      q.id === id
        ? {
            ...q,
            answer: {
              text: answerText,
              user: 'Seller',
              timestamp: new Date().toISOString()
            }
          }
        : q
    ))
    setAnswerText('')
    setShowAnswerForm(null)
    toast.success('Answer posted!')
  }

  const filteredQuestions = questions.filter(q =>
    q.question.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="bg-white rounded-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <HelpCircle className="w-6 h-6 text-primary-600" />
        <h2 className="text-2xl font-bold">Questions & Answers</h2>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search questions..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {/* Ask Question */}
      <div className="mb-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold mb-3">Have a question about this product?</h3>
        <div className="flex gap-3">
          <input
            type="text"
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            placeholder="Type your question here..."
            className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
            onKeyPress={(e) => e.key === 'Enter' && handleAskQuestion()}
          />
          <Button onClick={handleAskQuestion} disabled={!newQuestion.trim()}>
            Ask Question
          </Button>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Questions are usually answered within 24 hours
        </p>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {filteredQuestions.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <HelpCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No questions yet. Be the first to ask!</p>
          </div>
        ) : (
          filteredQuestions.map((q) => (
            <div key={q.id} className="border-b pb-6 last:border-b-0">
              {/* Question */}
              <div className="flex gap-4 mb-4">
                <Avatar src={q.user.avatar} size="md" />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="font-semibold">{q.user.name}</span>
                      <span className="text-gray-500 text-sm ml-2">
                        asked {formatDate(q.timestamp)}
                      </span>
                    </div>
                    <button
                      onClick={() => handleUpvote(q.id)}
                      className={`flex items-center gap-1 px-3 py-1 rounded-full transition-colors ${
                        q.upvoted
                          ? 'bg-primary-100 text-primary-600'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <ThumbsUp className="w-4 h-4" />
                      <span className="text-sm font-medium">{q.upvotes}</span>
                    </button>
                  </div>
                  <p className="text-gray-700 font-medium">{q.question}</p>
                </div>
              </div>

              {/* Answer */}
              {q.answer ? (
                <div className="ml-16 p-4 bg-green-50 border-l-4 border-green-500 rounded-r-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-green-700">{q.answer.user}</span>
                    <span className="text-gray-500 text-sm">
                      answered {formatDate(q.answer.timestamp)}
                    </span>
                  </div>
                  <p className="text-gray-700">{q.answer.text}</p>
                </div>
              ) : showAnswerForm === q.id ? (
                <div className="ml-16 space-y-3">
                  <textarea
                    value={answerText}
                    onChange={(e) => setAnswerText(e.target.value)}
                    placeholder="Write your answer..."
                    rows={3}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleAnswerQuestion(q.id)}
                      disabled={!answerText.trim()}
                    >
                      Post Answer
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setShowAnswerForm(null)
                        setAnswerText('')
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowAnswerForm(q.id)}
                  className="ml-16 flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Answer this question
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
