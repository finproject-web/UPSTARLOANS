import React from 'react'
import { Link } from 'react-router-dom'
import { User, Search, CheckCircle, ArrowRight, Shield, Clock, Users } from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'

const HowItWorks = () => {
  const { t } = useTranslation()
  const steps = [
    {
      icon: User,
      title: t('hiw.step1title'),
      description: t('hiw.step1desc'),
      details: [
        t('hiw.step1d1'),
        t('hiw.step1d2'),
        t('hiw.step1d3')
      ]
    },
    {
      icon: Search,
      title: t('hiw.step2title'),
      description: t('hiw.step2desc'),
      details: [
        t('hiw.step2d1'),
        t('hiw.step2d2'),
        t('hiw.step2d3')
      ]
    },
    {
      icon: CheckCircle,
      title: t('hiw.step3title'),
      description: t('hiw.step3desc'),
      details: [
        t('hiw.step3d1'),
        t('hiw.step3d2'),
        t('hiw.step3d3')
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-accent-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('hiw.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            {t('hiw.subtitle')}
          </p>
          <Link to="/personal-financing" className="btn-primary text-lg px-8 py-4">
            {t('hiw.getStarted')}
            <ArrowRight className="ml-2 w-5 h-5 inline" />
          </Link>
        </div>
      </section>

      {/* Main Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="relative">
                  {/* Step Number */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center text-xl font-bold">
                    {index + 1}
                  </div>
                  
                  {/* Step Card */}
                  <div className="card pt-8 h-full">
                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-8 h-8 text-primary-600" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                      {step.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-6 text-center">
                      {step.description}
                    </p>
                    
                    <ul className="space-y-3">
                      {step.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-center text-gray-700">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Connection Arrow */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-6 transform -translate-y-1/2">
                      <ArrowRight className="w-8 h-8 text-primary-300" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('hiw.whyTitle')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('hiw.whySubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('hiw.secureTitle')}</h3>
              <p className="text-gray-600">
                {t('hiw.secureDesc')}
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('hiw.quickTitle')}</h3>
              <p className="text-gray-600">
                {t('hiw.quickDesc')}
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('hiw.trustedTitle')}</h3>
              <p className="text-gray-600">
                {t('hiw.trustedDesc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Important Information */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-blue-900 mb-4">{t('hiw.infoTitle')}</h3>
            <div className="space-y-4 text-blue-800">
              <p>
                <strong>{t('hiw.infoCreditLabel')}</strong> {t('hiw.infoCredit')}
              </p>
              <p>
                <strong>{t('hiw.infoObligationLabel')}</strong> {t('hiw.infoObligation')}
              </p>
              <p>
                <strong>{t('hiw.infoTransparentLabel')}</strong> {t('hiw.infoTransparent')}
              </p>
              <p>
                <strong>{t('hiw.infoFreeLabel')}</strong> {t('hiw.infoFree')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t('hiw.ctaTitle')}
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            {t('hiw.ctaSubtitle')}
          </p>
          <Link to="/personal-financing" className="bg-white text-primary-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-50 transition-colors text-lg">
            {t('hiw.startApplication')}
            <ArrowRight className="ml-2 w-5 h-5 inline" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HowItWorks
