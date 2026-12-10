import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp, HelpCircle, ArrowRight } from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'

const FAQ = () => {
  const { t } = useTranslation()
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    { question: t('faq.f1q'), answer: t('faq.f1a') },
    { question: t('faq.f2q'), answer: t('faq.f2a') },
    { question: t('faq.f3q'), answer: t('faq.f3a') },
    { question: t('faq.f4q'), answer: t('faq.f4a') },
    { question: t('faq.f5q'), answer: t('faq.f5a') },
    { question: t('faq.f6q'), answer: t('faq.f6a') },
    { question: t('faq.f7q'), answer: t('faq.f7a') },
    { question: t('faq.f8q'), answer: t('faq.f8a') },
    { question: t('faq.f9q'), answer: t('faq.f9a') },
    { question: t('faq.f10q'), answer: t('faq.f10a') }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-accent-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-10 h-10 text-primary-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('faq.pageTitle')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('faq.pageSubtitle')}
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {openIndex === index ? (
                      <ChevronUp className="w-5 h-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500" />
                    )}
                  </div>
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-4 animate-slide-up">
                    <div className="border-t border-gray-200 pt-4">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Help Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('faq.stillHaveQuestions')}
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              {t('faq.supportHelp')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary text-lg px-8 py-4">
                {t('faq.contactSupport')}
                <ArrowRight className="ml-2 w-5 h-5 inline" />
              </Link>
              <Link to="/personal-financing" className="btn-secondary text-lg px-8 py-4">
                {t('faq.checkOptions')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            {t('faq.quickInfo')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('faq.noCreditImpact')}</h3>
              <p className="text-gray-600">
                {t('faq.noCreditImpactDesc')}
              </p>
            </div>
            <div className="card text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('faq.freeToUse')}</h3>
              <p className="text-gray-600">
                {t('faq.freeToUseDesc')}
              </p>
            </div>
            <div className="card text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('faq.securePrivate')}</h3>
              <p className="text-gray-600">
                {t('faq.securePrivateDesc')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FAQ
