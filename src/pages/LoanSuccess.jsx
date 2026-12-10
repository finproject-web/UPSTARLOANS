import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../i18n/useTranslation';

const LoanSuccess = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Generate credentials
    const generateCredentials = () => {
      const loanData = JSON.parse(sessionStorage.getItem('loanApplicationData') || '{}');
      const timestamp = Date.now();
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const username = `UL${loanData.name ? loanData.name.replace(/\s+/g, '').substring(0, 6).toUpperCase() : 'USER'}${timestamp.toString().slice(-4)}`;
      const password = `Temp@${randomNum}`;
      
      const userCredentials = {
        username: username,
        password: password,
        email: loanData.email,
        fullName: loanData.name || loanData.fullName,
        loanAmount: loanData.loanAmount,
        createdAt: new Date().toISOString()
      };
      
      // Store credentials
      localStorage.setItem('userCredentials', JSON.stringify(userCredentials));
      setCredentials(userCredentials);
      setLoading(false);
    };

    generateCredentials();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-xl">{t('loanSuccess.generating')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-black bg-opacity-70 backdrop-blur-sm border-b border-gray-800">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-white">
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">UpStart Loans</span>
            </div>
          </div>
        </nav>
      </header>

      {/* Success Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="bg-green-600 bg-opacity-20 border border-green-500 rounded-lg p-8 text-center mb-8">
            <div className="text-6xl mb-4">🎉</div>
            <h1 className="text-4xl font-bold text-green-400 mb-4">{t('loanSuccess.congratulations')}</h1>
            <p className="text-xl text-gray-300 mb-2">{t('loanSuccess.approved')}</p>
            <p className="text-lg text-gray-400">{t('loanSuccess.accountCreated')}</p>
          </div>

          {/* Credentials Section */}
          <div className="bg-gray-800 bg-opacity-70 backdrop-blur-sm border border-gray-700 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-yellow-500 mb-6 text-center">{t('loanSuccess.credentials')}</h2>
            
            <div className="bg-black bg-opacity-50 rounded-lg p-6 mb-6">
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-400 mb-1">{t('loanSuccess.emailAddress')}</p>
                  <p className="font-semibold text-white">{credentials?.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">{t('loanSuccess.fullName')}</p>
                  <p className="font-semibold text-white">{credentials?.fullName}</p>
                </div>
              </div>
              
              <div className="border-t border-gray-600 pt-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-400 mb-1">{t('loanSuccess.username')}</p>
                    <p className="font-mono font-bold text-yellow-400 text-lg">{credentials?.username}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">{t('loanSuccess.tempPassword')}</p>
                    <p className="font-mono font-bold text-yellow-400 text-lg">{credentials?.password}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-900 bg-opacity-30 border border-blue-500 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-300 mb-2">{t('loanSuccess.instructions')}</h3>
              <ul className="text-sm text-gray-300 space-y-2">
                <li>• {t('loanSuccess.instr1')}</li>
                <li>• {t('loanSuccess.instr2')} <span className="text-yellow-400">http://localhost:5175/login</span></li>
                <li>• {t('loanSuccess.instr3')}</li>
                <li>• {t('loanSuccess.instr4')}</li>
                <li>• {t('loanSuccess.instr5')}</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate('/login')}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold transition"
              >
                <i className="fas fa-sign-in-alt mr-2"></i> {t('loanSuccess.goToLogin')}
              </button>
              <button 
                onClick={() => navigate('/')}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 px-6 rounded-lg font-semibold transition"
              >
                <i className="fas fa-home mr-2"></i> {t('loanSuccess.backToHome')}
              </button>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-gray-800 bg-opacity-70 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
            <h3 className="text-xl font-bold text-yellow-500 mb-4">{t('loanSuccess.nextSteps')}</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 text-sm font-bold">1</div>
                <div>
                  <h4 className="font-semibold text-white">{t('loanSuccess.step1Title')}</h4>
                  <p className="text-gray-300 text-sm">{t('loanSuccess.step1Desc')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 text-sm font-bold">2</div>
                <div>
                  <h4 className="font-semibold text-white">{t('loanSuccess.step2Title')}</h4>
                  <p className="text-gray-300 text-sm">{t('loanSuccess.step2Desc')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 text-sm font-bold">3</div>
                <div>
                  <h4 className="font-semibold text-white">{t('loanSuccess.step3Title')}</h4>
                  <p className="text-gray-300 text-sm">{t('loanSuccess.step3Desc')}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 text-sm font-bold">4</div>
                <div>
                  <h4 className="font-semibold text-white">{t('loanSuccess.step4Title')}</h4>
                  <p className="text-gray-300 text-sm">{t('loanSuccess.step4Desc')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LoanSuccess;
