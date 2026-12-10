import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, FileText, CheckCircle, Gavel, CreditCard, ArrowRight, ArrowLeft, CheckCircle2, Download } from 'lucide-react';
import { saveInsuranceReview } from '../services/databaseService';
import { insuranceDocumentSections } from '../data/insuranceDocument';
import { insuranceDocumentSectionsEs } from '../data/insuranceDocumentEs';
import { isSpanishCustomer } from '../data/spanishCustomers';
import { downloadInsurancePolicyPDF } from '../utils/insurancePdf';
import { useTranslation } from '../i18n/useTranslation';

const InsurancePolicyReview = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [documentStep, setDocumentStep] = useState(0);
  const [customerEmail, setCustomerEmail] = useState('');
  const [userIP, setUserIP] = useState(t('common.loading'));
  const [idType, setIdType] = useState('');
  const [idDocumentFront, setIdDocumentFront] = useState(null);
  const [idDocumentBack, setIdDocumentBack] = useState(null);
  const [selfiePhoto, setSelfiePhoto] = useState(null);
  const [understandingStatement, setUnderstandingStatement] = useState('');
  const [agreements, setAgreements] = useState({
    agree1: false,
    agree2: false,
    agree3: false
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sectionAcknowledgments, setSectionAcknowledgments] = useState({});
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  const [customerData, setCustomerData] = useState(null);

  const totalSteps = 5;

  // Document sections structure - grouped by logical categories.
  // Spanish version is shown only to customers listed in spanishCustomers.js.
  const getDocumentSections = () => {
    try {
      const stored = sessionStorage.getItem('customerData');
      if (stored && isSpanishCustomer(JSON.parse(stored))) {
        return insuranceDocumentSectionsEs;
      }
    } catch (e) { /* ignore parse errors */ }
    return insuranceDocumentSections;
  };
  const documentSections = getDocumentSections();

  useEffect(() => {
    // Get customer email from session storage
    const storedCustomerData = sessionStorage.getItem('customerData');
    if (storedCustomerData) {
      const data = JSON.parse(storedCustomerData);
      setCustomerEmail(data.email);
      setCustomerData(data);
    }

    // Get user IP
    fetch('https://api.ipify.org?format=json')
      .then(response => response.json())
      .then(data => {
        setUserIP(data.ip);
      })
      .catch(error => {
        setUserIP(t('insurance.ipUnableToDetect'));
      });
  }, []);

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };

  const checkAgreements = () => {
    if (agreements.agree1 && agreements.agree2 && agreements.agree3) {
      nextStep();
    } else {
      alert(t('insurance.alertAgreeAll'));
    }
  };

  const checkIDSelection = () => {
    // ID selection is now optional, allow proceeding without it
    nextStep();
  };

  const handlePointCheck = (pointId) => {
    setSectionAcknowledgments(prev => ({
      ...prev,
      [pointId]: !prev[pointId]
    }));
  };

  const handleNextSection = () => {
    const currentSection = documentSections[documentStep];
    const allPointsChecked = currentSection.points.every(point => sectionAcknowledgments[point.id]);
    
    if (!allPointsChecked) {
      alert(t('insurance.alertCheckAllPoints'));
      return;
    }
    
    // Special validation for final section - require payment method selection
    if (documentStep === documentSections.length - 1 && !selectedPaymentMethod) {
      alert(t('insurance.alertSelectPayment'));
      return;
    }
    
    if (documentStep < documentSections.length - 1) {
      setDocumentStep(documentStep + 1);
      window.scrollTo(0, 0);
    } else {
      // All sections completed, move to next step
      nextStep();
    }
  };

  const handlePreviousSection = () => {
    if (documentStep > 0) {
      setDocumentStep(documentStep - 1);
      window.scrollTo(0, 0);
    }
  };

  const getCurrentSectionProgress = () => {
    const currentSection = documentSections[documentStep];
    const checkedCount = currentSection.points.filter(point => sectionAcknowledgments[point.id]).length;
    return `${checkedCount}/${currentSection.points.length}`;
  };

  const handleSubmit = async () => {
    if (!understandingStatement.trim()) {
      alert(t('insurance.alertUnderstanding'));
      return;
    }

    if (!customerEmail) {
      alert(t('insurance.alertEmailNotFound'));
      navigate('/customer-login');
      return;
    }

    setLoading(true);

    try {
      // Convert files to base64 for storage
      const convertFileToBase64 = (file) => {
        return new Promise((resolve, reject) => {
          if (!file) {
            resolve(null);
            return;
          }
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = () => resolve(reader.result);
          reader.onerror = error => reject(error);
        });
      };

      const idDocumentFrontBase64 = await convertFileToBase64(idDocumentFront);
      const idDocumentBackBase64 = await convertFileToBase64(idDocumentBack);
      const selfiePhotoBase64 = await convertFileToBase64(selfiePhoto);

      await saveInsuranceReview({
        email: customerEmail,
        understandingStatement: understandingStatement,
        ipAddress: userIP,
        idType: idType,
        idDocumentFront: idDocumentFrontBase64,
        idDocumentBack: idDocumentBackBase64,
        selfiePhoto: selfiePhotoBase64,
        paymentMethod: selectedPaymentMethod
      });

      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting review:', error);
      alert(t('insurance.alertSubmitError'));
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    const customerInfo = customerData
      ? {
          name: `${customerData.firstName || ''} ${customerData.lastName || ''}`.trim(),
          email: customerData.email || customerEmail,
          applicationId: customerData.applicationId
        }
      : { email: customerEmail };

    downloadInsurancePolicyPDF(customerInfo);
  };

  const StepIndicator = () => (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
      <div className="flex justify-between items-center">
        {[1, 2, 3, 4, 5].map((step) => (
          <React.Fragment key={step}>
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center font-bold border-2 ${
                step === currentStep
                  ? 'bg-orange-500 text-black border-orange-500'
                  : step < currentStep
                  ? 'bg-green-500 text-white border-green-500'
                  : 'bg-gray-100 text-gray-400 border-gray-300'
              }`}
            >
              {step < currentStep ? <CheckCircle className="w-6 h-6" /> : step}
            </div>
            {step < totalSteps && (
              <div className="flex-1 h-1 bg-gray-200 mx-2">
                <div
                  className={`h-full ${step < currentStep ? 'bg-green-500' : 'bg-gray-200'}`}
                  style={{ width: step < currentStep ? '100%' : '0%' }}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      <div className="flex justify-between mt-2 text-xs text-gray-500">
        <span>{t('insurance.readPolicy')} ({t('insurance.section')} {documentStep + 1}/{documentSections.length})</span>
        <span>{t('insurance.agreeTerms')}</span>
        <span>{t('insurance.legalConsequences')}</span>
        <span>{t('insurance.idProof')}</span>
        <span>{t('insurance.confirmation')}</span>
      </div>
    </div>
  );

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-bold text-gray-900">UpStart Loans</h1>
                <span className="ml-2 text-sm text-gray-500">{t('insurance.title')}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="text-green-500 text-6xl mb-4">
              <CheckCircle2 className="w-16 h-16 mx-auto" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('insurance.completedTitle')}</h2>
            <p className="text-gray-600 mb-6">
              {t('insurance.completedMessage')}
            </p>
            <button
              onClick={() => navigate('/customer-dashboard')}
              className="bg-orange-500 text-black py-3 px-8 rounded-lg font-semibold hover:bg-orange-600 transition"
            >
              {t('insurance.returnDashboard')}
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">UpStart Loans</h1>
              <span className="ml-2 text-sm text-gray-500">{t('insurance.title')}</span>
            </div>
            <span className="text-gray-500 text-sm flex items-center">
              <Shield className="w-4 h-4 mr-2" />
              {t('insurance.secureReview')}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StepIndicator />

        {/* Step 1: Read Legal Document - Individual Points */}
        {currentStep === 1 && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <FileText className="w-6 h-6 mr-2 text-orange-500" />
              {t('insurance.step1Title')}
            </h2>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-start">
                <Shield className="w-5 h-5 text-blue-500 mr-3 mt-0.5" />
                <div>
                  <p className="text-gray-900 text-sm font-medium mb-1">{t('insurance.whyHere')}</p>
                  <p className="text-gray-700 text-sm mb-3">
                    {t('insurance.whyHereBody')}
                  </p>
                  <p className="text-gray-600 text-xs">
                    {t('insurance.progress')}: {t('insurance.section')} {documentStep + 1} {t('insurance.of')} {documentSections.length}
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-6 flex justify-end">
              <button
                onClick={handleDownloadPDF}
                className="bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center text-sm"
              >
                <Download className="w-4 h-4 mr-2" />
                {t('insurance.downloadPdf')}
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>{t('insurance.readingProgress')}</span>
                <span>{Math.round(((documentStep + 1) / documentSections.length) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((documentStep + 1) / documentSections.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Current Section */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6 border-2 border-gray-200">
              <div className="flex items-start mb-6">
                <div className="bg-orange-500 text-white rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold mr-4 mt-0.5 flex-shrink-0">
                  {documentStep + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {documentSections[documentStep].title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {t('insurance.readCheckPoints')}
                  </p>
                </div>
              </div>

              {/* Points in this section */}
              <div className="ml-14 space-y-4">
                {documentSections[documentStep].points.map((point, index) => (
                  <div key={point.id} className="bg-white rounded-lg p-4 border border-gray-200">
                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sectionAcknowledgments[point.id] || false}
                        onChange={() => handlePointCheck(point.id)}
                        className="mt-1 w-5 h-5 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-gray-900 mb-1">{point.title}</h4>
                        <p className="text-gray-700 text-sm leading-relaxed">{point.content}</p>
                      </div>
                    </label>
                  </div>
                ))}
              </div>

              {/* Payment Method Selection - Only show in final section */}
              {documentStep === documentSections.length - 1 && (
                <div className="ml-14 mt-6 bg-orange-50 border-2 border-orange-200 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <CreditCard className="w-5 h-5 mr-2 text-orange-500" />
                    {t('insurance.selectPaymentMethod')}
                  </h4>
                  <div className="space-y-3">
                    <label className="flex items-start space-x-3 cursor-pointer bg-white p-3 rounded-lg border border-gray-200 hover:border-orange-300 transition">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cashapp"
                        checked={selectedPaymentMethod === 'cashapp'}
                        onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                        className="mt-1 w-5 h-5 text-orange-500 focus:ring-orange-500"
                      />
                      <div className="flex-1">
                        <h5 className="text-sm font-semibold text-gray-900 mb-1">{t('insurance.cashApp')}</h5>
                        <p className="text-gray-600 text-xs">{t('insurance.cashAppDesc')}</p>
                      </div>
                    </label>
                    <label className="flex items-start space-x-3 cursor-pointer bg-white p-3 rounded-lg border border-gray-200 hover:border-orange-300 transition">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="barcode"
                        checked={selectedPaymentMethod === 'barcode'}
                        onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                        className="mt-1 w-5 h-5 text-orange-500 focus:ring-orange-500"
                      />
                      <div className="flex-1">
                        <h5 className="text-sm font-semibold text-gray-900 mb-1">{t('insurance.barcode')}</h5>
                        <p className="text-gray-600 text-xs">{t('insurance.barcodeDesc')}</p>
                      </div>
                    </label>
                  </div>
                  {selectedPaymentMethod && (
                    <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-green-800 text-sm flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        {t('insurance.youSelected')} {selectedPaymentMethod === 'cashapp' ? t('insurance.cashApp') : t('insurance.barcode')}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Section Progress */}
            <div className="bg-white rounded-lg p-4 mb-6 border-2 border-orange-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-orange-500" />
                  <span className="text-sm font-medium text-gray-900">
                    {t('insurance.sectionProgress')}: {getCurrentSectionProgress()} {t('insurance.pointsChecked')}
                  </span>
                </div>
                <div className="text-xs text-gray-500">
                  {t('insurance.mustCheckAll')}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
              <button
                onClick={handlePreviousSection}
                disabled={documentStep === 0}
                className="bg-gray-200 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('insurance.previousSection')}
              </button>
              <button
                onClick={handleNextSection}
                className="bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center"
              >
                {documentStep >= documentSections.length - 1 ? (
                  <>
                    <CheckCircle className="w-5 h-5 mr-2" />
                    {t('insurance.completeReading')}
                  </>
                ) : (
                  <>
                    {t('insurance.nextSection')} ({documentStep + 2}/{documentSections.length})
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </button>
            </div>

            {/* Document Overview */}
            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">{t('insurance.docOverview')}</h4>
              <div className="grid grid-cols-9 gap-2">
                {documentSections.map((section, index) => (
                  <div
                    key={section.id}
                    className={`h-2 rounded-full ${
                      index < documentStep 
                        ? 'bg-green-500' 
                        : index === documentStep 
                        ? 'bg-orange-500' 
                        : 'bg-gray-300'
                    }`}
                    title={section.title}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                <span>{t('insurance.section')} 1</span>
                <span>{t('insurance.section')} {documentSections.length}</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Agree to Terms */}
        {currentStep === 2 && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <CheckCircle className="w-6 h-6 mr-2 text-orange-500" />
              {t('insurance.step2Title')}
            </h2>

            <div className="space-y-4 mb-6">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreements.agree1}
                  onChange={(e) => setAgreements({ ...agreements, agree1: e.target.checked })}
                  className="mt-1 w-5 h-5 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                />
                <span className="text-gray-700 text-sm">
                  {t('insurance.agree1')}
                </span>
              </label>
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreements.agree2}
                  onChange={(e) => setAgreements({ ...agreements, agree2: e.target.checked })}
                  className="mt-1 w-5 h-5 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                />
                <span className="text-gray-700 text-sm">
                  {t('insurance.agree2')}
                </span>
              </label>
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreements.agree3}
                  onChange={(e) => setAgreements({ ...agreements, agree3: e.target.checked })}
                  className="mt-1 w-5 h-5 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                />
                <span className="text-gray-700 text-sm">
                  {t('insurance.agree3')}
                </span>
              </label>
            </div>

            <div className="flex justify-between">
              <button
                onClick={prevStep}
                className="bg-gray-200 text-gray-700 py-3 px-8 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('common.previous')}
              </button>
              <button
                onClick={checkAgreements}
                className="bg-orange-500 text-black py-3 px-8 rounded-lg font-semibold hover:bg-orange-600 transition flex items-center"
              >
                {t('common.continue')}
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Legal Consequences */}
        {currentStep === 3 && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Gavel className="w-6 h-6 mr-2 text-orange-500" />
              {t('insurance.step3Title')}
            </h2>

            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 mb-6">
              <h3 className="text-red-600 font-semibold mb-2">{t('insurance.legalNotice')}</h3>
              <p className="text-gray-900 text-sm">
                {t('insurance.legalNoticeBody')}
              </p>
            </div>

            <div className="space-y-4 text-gray-700 text-sm">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-orange-500 font-semibold mb-2">{t('insurance.fraudTitle')}</h4>
                <p>
                  {t('insurance.fraudBody')}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-orange-500 font-semibold mb-2">{t('insurance.cancelTitle')}</h4>
                <p>
                  {t('insurance.cancelBody')}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-orange-500 font-semibold mb-2">{t('insurance.actionTitle')}</h4>
                <p>
                  {t('insurance.actionBody')}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-orange-500 font-semibold mb-2">{t('insurance.creditTitle')}</h4>
                <p>
                  {t('insurance.creditBody')}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-between">
              <button
                onClick={prevStep}
                className="bg-gray-200 text-gray-700 py-3 px-8 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('common.previous')}
              </button>
              <button
                onClick={nextStep}
                className="bg-orange-500 text-black py-3 px-8 rounded-lg font-semibold hover:bg-orange-600 transition flex items-center"
              >
                {t('insurance.understandConsequences')}
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: ID Proof */}
        {currentStep === 4 && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <CreditCard className="w-6 h-6 mr-2 text-orange-500" />
              {t('insurance.step4Title')}
            </h2>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-blue-700 text-sm flex items-center">
                <Shield className="w-4 h-4 mr-2" />
                {t('insurance.idOptional')}
              </p>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-medium mb-2">{t('insurance.selectIdType')}</label>
              <select
                value={idType}
                onChange={(e) => setIdType(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg text-gray-900 p-3 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option value="">{t('insurance.idTypePlaceholder')}</option>
                <option value="driver_license">{t('insurance.idDriverLicense')}</option>
                <option value="passport">{t('insurance.idPassport')}</option>
                <option value="state_id">{t('insurance.idStateId')}</option>
                <option value="national_id">{t('insurance.idNationalId')}</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-medium mb-2">{t('insurance.uploadIdFront')}</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-orange-500 transition cursor-pointer">
                <input
                  type="file"
                  id="idDocumentFront"
                  accept="image/*,.pdf"
                  onChange={(e) => setIdDocumentFront(e.target.files[0])}
                  className="hidden"
                />
                <label htmlFor="idDocumentFront" className="cursor-pointer">
                  <CreditCard className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                  <p className="text-gray-600 text-sm mb-1">
                    {idDocumentFront ? idDocumentFront.name : t('insurance.clickToUpload')}
                  </p>
                  <p className="text-gray-400 text-xs">{t('insurance.fileTypesImagePdf')}</p>
                </label>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-medium mb-2">{t('insurance.uploadIdBack')}</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-orange-500 transition cursor-pointer">
                <input
                  type="file"
                  id="idDocumentBack"
                  accept="image/*,.pdf"
                  onChange={(e) => setIdDocumentBack(e.target.files[0])}
                  className="hidden"
                />
                <label htmlFor="idDocumentBack" className="cursor-pointer">
                  <CreditCard className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                  <p className="text-gray-600 text-sm mb-1">
                    {idDocumentBack ? idDocumentBack.name : t('insurance.clickToUpload')}
                  </p>
                  <p className="text-gray-400 text-xs">{t('insurance.fileTypesImagePdf')}</p>
                </label>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-medium mb-2">{t('insurance.uploadSelfie')}</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-orange-500 transition cursor-pointer">
                <input
                  type="file"
                  id="selfiePhoto"
                  accept="image/*"
                  onChange={(e) => setSelfiePhoto(e.target.files[0])}
                  className="hidden"
                />
                <label htmlFor="selfiePhoto" className="cursor-pointer">
                  <Shield className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                  <p className="text-gray-600 text-sm mb-1">
                    {selfiePhoto ? selfiePhoto.name : t('insurance.clickToUpload')}
                  </p>
                  <p className="text-gray-400 text-xs">{t('insurance.fileTypesImage')}</p>
                </label>
              </div>
              <p className="text-gray-500 text-xs mt-2">
                {t('insurance.selfieNote')}
              </p>
            </div>

            <div className="mb-6">
              <p className="text-gray-500 text-sm mb-2">{t('insurance.ipAddress')}</p>
              <p className="text-gray-900 font-mono text-sm bg-gray-50 p-2 rounded">{userIP}</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-blue-700 text-sm flex items-center">
                <Shield className="w-4 h-4 mr-2" />
                {t('insurance.ipNote')}
              </p>
            </div>

            <div className="flex justify-between">
              <button
                onClick={prevStep}
                className="bg-gray-200 text-gray-700 py-3 px-8 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('common.previous')}
              </button>
              <button
                onClick={checkIDSelection}
                className="bg-orange-500 text-black py-3 px-8 rounded-lg font-semibold hover:bg-orange-600 transition flex items-center"
              >
                {t('common.continue')}
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        )}

        {/* Step 5: Confirmation */}
        {currentStep === 5 && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <CheckCircle2 className="w-6 h-6 mr-2 text-orange-500" />
              {t('insurance.step5Title')}
            </h2>

            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-medium mb-2">{t('insurance.understandingStatement')}</label>
              <textarea
                value={understandingStatement}
                onChange={(e) => setUnderstandingStatement(e.target.value)}
                rows={4}
                className="w-full bg-white border border-gray-300 rounded-lg text-gray-900 p-3 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder={t('insurance.understandingPlaceholder')}
              />
              <p className="text-xs text-gray-500 mt-2">
                {t('insurance.understandingHelper')}
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-green-700 text-sm flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                {t('insurance.submitConfirm')}
              </p>
            </div>

            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4 mb-6">
              <p className="text-red-900 font-bold text-sm mb-3">
                <strong>{t('insurance.legalTitle')}</strong>
              </p>
              <p className="text-red-800 text-xs mb-2">
                <strong>{t('insurance.legalFund')}</strong>
              </p>
              <p className="text-red-800 text-xs mb-2">
                <strong>{t('insurance.legalCancel')}</strong>
              </p>
              <p className="text-red-800 text-xs mb-2">
                <strong>{t('insurance.legalRightsIntro')}</strong>
              </p>
              <ul className="list-disc list-inside text-red-800 text-xs space-y-1 ml-2">
                <li>{t('insurance.legalItem1')}</li>
                <li>{t('insurance.legalItem2')}</li>
                <li>{t('insurance.legalItem3')}</li>
              </ul>
              <p className="text-red-800 text-xs mt-3">
                <strong>{t('insurance.legalFollow')}</strong>
              </p>
            </div>

            <div className="flex justify-between">
              <button
                onClick={prevStep}
                className="bg-gray-200 text-gray-700 py-3 px-8 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('common.previous')}
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="bg-green-600 text-white py-3 px-8 rounded-lg font-semibold hover:bg-green-700 transition flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    {t('insurance.submitting')}
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    {t('insurance.submit')}
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default InsurancePolicyReview;
