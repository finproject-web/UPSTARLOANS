import React from 'react'
import { Link } from 'react-router-dom'
import { Shield, Users, FileText, Clock, CheckCircle, ArrowRight, TrendingUp, Lock, HeadphonesIcon, Star, Zap, BarChart3, Award, Target, Lightbulb, Building } from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'

const Home = () => {
  const { t } = useTranslation()
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <img src="/logo.png" alt="UpStart Loans" className="w-20 h-20 object-contain" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 animate-fade-in">
              {t('home.heroTitle')}
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-4xl mx-auto animate-slide-up">
              {t('home.heroSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <Link to="/loan-application" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 px-8 rounded-xl text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                {t('home.viewOptions')}
                <ArrowRight className="ml-2 w-5 h-5 inline" />
              </Link>
              <Link to="/how-it-works" className="bg-white text-indigo-600 font-bold py-4 px-8 rounded-xl text-lg border-2 border-indigo-200 hover:bg-indigo-50 transition-all duration-300">
                {t('home.learnHowItWorks')}
              </Link>
            </div>
            <p className="text-sm text-gray-500 text-center max-w-2xl mx-auto">
              {t('home.heroNote')}
            </p>
            <p className="text-xs text-gray-500 text-center max-w-3xl mx-auto mt-2">
              {t('home.heroFees')}
            </p>
            <p className="text-xs text-gray-400 text-center max-w-3xl mx-auto mt-2">
              {t('home.heroNoObligation')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-x-4 space-y-2 sm:space-y-0 text-sm text-gray-600">
              <div className="flex flex-col items-center">
                <span className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-1 text-green-500" />
                  {t('home.check1')}
                </span>
                <span className="text-xs text-gray-500 mt-1">{t('home.check1sub')}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-1 text-green-500" />
                  {t('home.check2')}
                </span>
                <span className="text-xs text-gray-500 mt-1">{t('home.check2sub')}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-1 text-green-500" />
                  {t('home.check3')}
                </span>
                <span className="text-xs text-gray-500 mt-1">{t('home.check3sub')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t('home.whyTitle')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('home.whySubtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t('home.personalized')}</h3>
              <p className="text-gray-600">{t('home.personalizedDesc')}</p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t('home.competitive')}</h3>
              <p className="text-gray-600">{t('home.competitiveDesc')}</p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t('home.quickProcess')}</h3>
              <p className="text-gray-600">{t('home.quickProcessDesc')}</p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100 hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t('home.expertSupport')}</h3>
              <p className="text-gray-600">{t('home.expertSupportDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t('home.marketplaceTitle')}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* We connect you with verified providers */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {t('home.verifiedProviders')}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t('home.verifiedProvidersDesc')}
              </p>
            </div>

            {/* You choose what works best for you */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {t('home.youChoose')}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t('home.youChooseDesc')}
              </p>
            </div>

            {/* No obligation to proceed */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mb-6">
                <CheckCircle className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {t('home.noObligation')}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t('home.noObligationDesc')}
              </p>
            </div>

            {/* Your data is handled securely */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Lock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {t('home.dataSecure')}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t('home.dataSecureDesc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW OUR PLATFORM WORKS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t('home.platformTitle')}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Submit your request */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mb-6">
                <FileText className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {t('home.submitRequest')}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t('home.submitRequestDesc')}
              </p>
            </div>

            {/* Get matched */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {t('home.getMatched')}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t('home.getMatchedDesc')}
              </p>
            </div>

            {/* Choose your option */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {t('home.chooseOption')}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t('home.chooseOptionDesc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MULTIPLE PROVIDERS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t('home.providersTitle')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('home.providersSubtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Provider 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
                <Building className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('home.traditionalBanks')}</h3>
              <p className="text-gray-600">{t('home.traditionalBanksDesc')}</p>
            </div>

            {/* Provider 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mb-4">
                <TrendingUp className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('home.onlineLenders')}</h3>
              <p className="text-gray-600">{t('home.onlineLendersDesc')}</p>
            </div>

            {/* Provider 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-4">
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('home.creditUnions')}</h3>
              <p className="text-gray-600">{t('home.creditUnionsDesc')}</p>
            </div>

            {/* Provider 4 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
                <Award className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('home.fintechPlatforms')}</h3>
              <p className="text-gray-600">{t('home.fintechPlatformsDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Privacy Section */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t('home.securityTitle')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('home.securitySubtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <div className="flex items-center mb-4">
                <Lock className="w-8 h-8 text-indigo-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-900">{t('home.bankSecurity')}</h3>
              </div>
              <p className="text-gray-600 mb-4">{t('home.bankSecurityDesc')}</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />{t('home.bankSecurityB1')}</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />{t('home.bankSecurityB2')}</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />{t('home.bankSecurityB3')}</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <div className="flex items-center mb-4">
                <Shield className="w-8 h-8 text-green-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-900">{t('home.privacyProtection')}</h3>
              </div>
              <p className="text-gray-600 mb-4">{t('home.privacyProtectionDesc')}</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />{t('home.privacyB1')}</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />{t('home.privacyB2')}</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />{t('home.privacyB3')}</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <div className="flex items-center mb-4">
                <Users className="w-8 h-8 text-purple-600 mr-3" />
                <h3 className="text-xl font-bold text-gray-900">{t('home.trustedNetwork')}</h3>
              </div>
              <p className="text-gray-600 mb-4">{t('home.trustedNetworkDesc')}</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />{t('home.trustedB1')}</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />{t('home.trustedB2')}</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />{t('home.trustedB3')}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How We Protect Your Data Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t('home.protectTitle')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('home.protectSubtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 rounded-2xl border-2 border-indigo-100 bg-indigo-50 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Lock className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{t('home.encryption')}</h3>
              <p className="text-sm text-gray-600">{t('home.encryptionDesc')}</p>
            </div>
            
            <div className="text-center p-6 rounded-2xl border-2 border-green-100 bg-green-50 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{t('home.secureStorage')}</h3>
              <p className="text-sm text-gray-600">{t('home.secureStorageDesc')}</p>
            </div>
            
            <div className="text-center p-6 rounded-2xl border-2 border-blue-100 bg-blue-50 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{t('home.accessControl')}</h3>
              <p className="text-sm text-gray-600">{t('home.accessControlDesc')}</p>
            </div>
            
            <div className="text-center p-6 rounded-2xl border-2 border-purple-100 bg-purple-50 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{t('home.regularAudits')}</h3>
              <p className="text-sm text-gray-600">{t('home.regularAuditsDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('home.servicesTitle')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('home.servicesSubtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('home.flexibleFinancing')}</h3>
              <p className="text-gray-600">{t('home.flexibleFinancingDesc')}</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('home.quickReview')}</h3>
              <p className="text-gray-600">{t('home.quickReviewDesc')}</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('home.securePrivate')}</h3>
              <p className="text-gray-600">{t('home.securePrivateDesc')}</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <HeadphonesIcon className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('home.dedicatedSupport')}</h3>
              <p className="text-gray-600">{t('home.dedicatedSupportDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-100">
              <Users className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">100,000+</div>
              <div className="text-gray-600">{t('home.happyCustomers')}</div>
            </div>
            <div className="p-8 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-100">
              <FileText className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">500,000+</div>
              <div className="text-gray-600">{t('home.applicationsProcessed')}</div>
            </div>
            <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-100">
              <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">{t('home.bankLevel')}</div>
              <div className="text-gray-600">{t('home.securityProtection')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('nav.howItWorks')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('home.howSubtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-indigo-600">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('home.step1title')}</h3>
              <p className="text-gray-600">{t('home.step1desc')}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-indigo-600">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('home.step2title')}</h3>
              <p className="text-gray-600">{t('home.step2desc')}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-indigo-600">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('home.step3title')}</h3>
              <p className="text-gray-600">{t('home.step3desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('home.commonQuestions')}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                <Lightbulb className="w-5 h-5 text-indigo-600 mr-2" />
                {t('home.faq1q')}
              </h3>
              <p className="text-gray-600">{t('home.faq1a')}</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                <Lightbulb className="w-5 h-5 text-indigo-600 mr-2" />
                {t('home.faq2q')}
              </h3>
              <p className="text-gray-600">{t('home.faq2a')}</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                <Lightbulb className="w-5 h-5 text-indigo-600 mr-2" />
                {t('home.faq3q')}
              </h3>
              <p className="text-gray-600">{t('home.faq3a')}</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                <Lightbulb className="w-5 h-5 text-indigo-600 mr-2" />
                {t('home.faq4q')}
              </h3>
              <p className="text-gray-600">{t('home.faq4a')}</p>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link to="/faq" className="inline-flex items-center space-x-2 bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors duration-200">
              <FileText className="w-5 h-5" />
              <span>{t('home.viewAllFaqs')}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t('home.ctaTitle')}
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            {t('home.ctaSubtitle')}
          </p>
          <Link to="/loan-application" className="inline-flex items-center space-x-2 bg-white text-indigo-600 font-bold py-4 px-8 rounded-xl hover:bg-gray-50 transition-colors text-lg">
            <CheckCircle className="w-6 h-6" />
            <span>{t('hiw.getStarted')}</span>
            <ArrowRight className="ml-2 w-5 h-5 inline" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
