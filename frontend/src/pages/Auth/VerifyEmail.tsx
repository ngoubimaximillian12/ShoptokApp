import { useState, useEffect } from 'react'
import { Mail, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'
import { useNavigate, useSearchParams } from 'react-router-dom'

export default function VerifyEmail() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [status, setStatus] = useState<'pending' | 'success' | 'error'>('pending')
  const [countdown, setCountdown] = useState(60)
  const [canResend, setCanResend] = useState(false)

  const email = searchParams.get('email') || 'user@example.com'

  useEffect(() => {
    // Simulate email verification check
    const token = searchParams.get('token')
    if (token) {
      setTimeout(() => {
        setStatus('success')
        toast.success('Email verified successfully!')
        setTimeout(() => navigate('/'), 2000)
      }, 1500)
    }
  }, [searchParams, navigate])

  useEffect(() => {
    if (countdown > 0 && !canResend) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    } else if (countdown === 0) {
      setCanResend(true)
    }
  }, [countdown, canResend])

  const handleResend = () => {
    setCountdown(60)
    setCanResend(false)
    toast.success('Verification email sent!')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        {/* Icon */}
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${
          status === 'success' ? 'bg-green-100' : 
          status === 'error' ? 'bg-red-100' : 
          'bg-primary-100'
        }`}>
          {status === 'success' ? (
            <CheckCircle className="w-10 h-10 text-green-600" />
          ) : status === 'error' ? (
            <AlertCircle className="w-10 h-10 text-red-600" />
          ) : (
            <Mail className="w-10 h-10 text-primary-600" />
          )}
        </div>

        {/* Content based on status */}
        {status === 'pending' && (
          <>
            <h1 className="text-3xl font-bold text-center mb-4">Verify Your Email</h1>
            <p className="text-gray-600 text-center mb-6">
              We've sent a verification link to:
            </p>
            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-center">
              <p className="font-semibold text-lg">{email}</p>
            </div>
            <p className="text-gray-600 text-center text-sm mb-6">
              Click the link in the email to verify your account. The link will expire in 24 hours.
            </p>
            
            <div className="space-y-3">
              <Button
                onClick={handleResend}
                disabled={!canResend}
                variant="outline"
                className="w-full"
              >
                {canResend ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Resend Email
                  </>
                ) : (
                  `Resend in ${countdown}s`
                )}
              </Button>
              
              <Button
                onClick={() => navigate('/login')}
                variant="outline"
                className="w-full"
              >
                Back to Login
              </Button>
            </div>

            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Tip:</strong> Check your spam folder if you don't see the email in your inbox.
              </p>
            </div>
          </>
        )}

        {status === 'success' && (
          <>
            <h1 className="text-3xl font-bold text-center mb-4 text-green-600">
              Email Verified!
            </h1>
            <p className="text-gray-600 text-center mb-6">
              Your email has been successfully verified. You can now access all features.
            </p>
            <p className="text-gray-500 text-center text-sm">
              Redirecting to home page...
            </p>
          </>
        )}

        {status === 'error' && (
          <>
            <h1 className="text-3xl font-bold text-center mb-4 text-red-600">
              Verification Failed
            </h1>
            <p className="text-gray-600 text-center mb-6">
              The verification link is invalid or has expired.
            </p>
            <Button onClick={handleResend} className="w-full">
              <RefreshCw className="w-4 h-4 mr-2" />
              Send New Link
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
