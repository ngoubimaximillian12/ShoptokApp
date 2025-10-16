import { useState } from 'react'
import { Shield, Smartphone, Key, Check, Copy } from 'lucide-react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'
import QRCode from 'react-qr-code'

export default function TwoFactorSetup() {
  const [step, setStep] = useState(1)
  const [verificationCode, setVerificationCode] = useState('')
  const [backupCodes] = useState([
    'ABCD-1234-EFGH',
    'IJKL-5678-MNOP',
    'QRST-9012-UVWX',
    'YZAB-3456-CDEF',
    'GHIJ-7890-KLMN',
    'OPQR-1234-STUV'
  ])

  const secretKey = 'JBSWY3DPEHPK3PXP'
  const qrValue = `otpauth://totp/ShopTok:user@email.com?secret=${secretKey}&issuer=ShopTok`

  const handleVerify = () => {
    if (verificationCode.length === 6) {
      setStep(3)
      toast.success('2FA enabled successfully!')
    } else {
      toast.error('Please enter a valid 6-digit code')
    }
  }

  const copyBackupCodes = () => {
    navigator.clipboard.writeText(backupCodes.join('\n'))
    toast.success('Backup codes copied!')
  }

  const copySecretKey = () => {
    navigator.clipboard.writeText(secretKey)
    toast.success('Secret key copied!')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary-600" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Two-Factor Authentication</h1>
            <p className="text-gray-600">Add an extra layer of security to your account</p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  step >= i ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {step > i ? <Check className="w-6 h-6" /> : i}
                </div>
                {i < 3 && (
                  <div className={`w-16 h-1 mx-2 ${step > i ? 'bg-primary-600' : 'bg-gray-200'}`}></div>
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Install Authenticator */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold mb-4">Step 1: Install Authenticator App</h2>
                <p className="text-gray-600 mb-4">
                  Download and install an authenticator app on your phone:
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <Smartphone className="w-6 h-6 text-primary-600" />
                    <div>
                      <div className="font-semibold">Google Authenticator</div>
                      <div className="text-sm text-gray-600">iOS & Android</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <Smartphone className="w-6 h-6 text-primary-600" />
                    <div>
                      <div className="font-semibold">Microsoft Authenticator</div>
                      <div className="text-sm text-gray-600">iOS & Android</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <Smartphone className="w-6 h-6 text-primary-600" />
                    <div>
                      <div className="font-semibold">Authy</div>
                      <div className="text-sm text-gray-600">iOS & Android</div>
                    </div>
                  </div>
                </div>
              </div>
              <Button onClick={() => setStep(2)} className="w-full">
                Continue
              </Button>
            </div>
          )}

          {/* Step 2: Scan QR Code */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold mb-4">Step 2: Scan QR Code</h2>
                <p className="text-gray-600 mb-6">
                  Scan this QR code with your authenticator app:
                </p>
                <div className="flex justify-center mb-6">
                  <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
                    <QRCode value={qrValue} size={200} />
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-2">Or enter this key manually:</p>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 bg-white px-4 py-2 rounded border font-mono text-sm">
                      {secretKey}
                    </code>
                    <button
                      onClick={copySecretKey}
                      className="p-2 hover:bg-gray-200 rounded"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Enter 6-digit code from your app
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                  className="w-full px-4 py-3 border rounded-lg text-center text-2xl font-mono tracking-wider focus:ring-2 focus:ring-primary-500"
                  placeholder="000000"
                />
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                  Back
                </Button>
                <Button onClick={handleVerify} disabled={verificationCode.length !== 6} className="flex-1">
                  Verify & Continue
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Backup Codes */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold mb-4">Step 3: Save Backup Codes</h2>
                <p className="text-gray-600 mb-6">
                  Save these backup codes in a secure place. You can use them to access your account if you lose your phone.
                </p>
                <div className="bg-gray-50 rounded-lg p-6 mb-4">
                  <div className="grid grid-cols-2 gap-3">
                    {backupCodes.map((code, i) => (
                      <div key={i} className="bg-white px-4 py-2 rounded border font-mono text-sm">
                        {code}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={copyBackupCodes} className="flex-1">
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Codes
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Download
                  </Button>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <Shield className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-yellow-800">
                    <p className="font-semibold mb-1">Important:</p>
                    <p>Each backup code can only be used once. Store them securely and never share them with anyone.</p>
                  </div>
                </div>
              </div>

              <Button onClick={() => window.location.href = '/settings'} className="w-full">
                <Check className="w-5 h-5 mr-2" />
                Complete Setup
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
