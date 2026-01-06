import React, { useState, useEffect } from 'react';
import { useVoiceCall } from '../../../contexts/VoiceCallContext';
import './CarLoanForm.css';
import '../VoiceSpeaker.css';

const CarLoanForm = ({ onClose }) => {
  const { setFormOpen } = useVoiceCall();
  const [currentStep, setCurrentStep] = useState(1); // Start directly at form 1
  const [fillMode, setFillMode] = useState('manual'); // 'auto' or 'manual'

  useEffect(() => {
    // Set form as open when component mounts
    setFormOpen(true);
    // Set form as closed when component unmounts
    return () => {
      setFormOpen(false);
    };
  }, [setFormOpen]);
  const [formData, setFormData] = useState({
    // Form 1: Loan & Vehicle Details
    loanPurpose: '',
    loanAmount: '',
    loanTenure: '',
    preferredEMI: '',
    interestType: '',
    vehiclePrice: '',
    downPayment: '',
    downPaymentSource: '',
    processingFeeMode: '',
    manufacturer: '',
    modelVariant: '',
    fuelType: '',
    transmission: '',
    insuranceIncluded: '',
    dealerName: '',
    dealerCity: '',
    proformaInvoice: null,
    
    // Form 2: Income & Repayment Capacity
    employmentType: '',
    monthlyNetIncome: '',
    otherMonthlyIncome: '',
    monthlyLivingExpenses: '',
    existingLoanEMI: '',
    creditCardOutstanding: '',
    
    // Form 3: Banking, Consent & Finalization
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    accountType: '',
    preferredDebitDate: '',
    autoDebitMode: '',
    carInsurance: '',
    loanProtectionCover: '',
    creditBureauConsent: false,
    kycConsent: false,
    termsAcceptance: false,
  });

  const [errors, setErrors] = useState({});

  // Dummy auto-fill data - excluding complex fields
  const dummyAutoFillData = {
    // Simple fields - auto-filled
    loanPurpose: 'New',
    interestType: 'Fixed',
    vehiclePrice: '800000',
    downPayment: '300000',
    downPaymentSource: 'Savings',
    processingFeeMode: 'Upfront',
    manufacturer: 'Toyota',
    modelVariant: 'Camry Hybrid',
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    insuranceIncluded: 'Yes',
    dealerName: 'ABC Motors',
    dealerCity: 'Mumbai',
    employmentType: 'Salaried',
    monthlyNetIncome: '75000',
    otherMonthlyIncome: '10000',
    monthlyLivingExpenses: '30000',
    existingLoanEMI: '5000',
    creditCardOutstanding: '15000',
    bankName: 'Demo Bank',
    accountNumber: '1234567890123',
    ifscCode: 'DEMO0001234',
    accountType: 'Savings',
    preferredDebitDate: '5',
    autoDebitMode: 'NACH',
    carInsurance: 'Opt In',
    loanProtectionCover: 'Yes',
    creditBureauConsent: true,
    kycConsent: true,
    termsAcceptance: true,
    // Complex fields - kept empty (user must fill manually)
    loanAmount: '',
    loanTenure: '',
    preferredEMI: '',
  };

  const handleAutoFill = () => {
    setFormData(prev => ({
      ...prev,
      ...dummyAutoFillData
    }));
    setFillMode('auto');
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.loanPurpose) newErrors.loanPurpose = 'Required';
    if (!formData.loanAmount) newErrors.loanAmount = 'Required';
    if (!formData.loanTenure) newErrors.loanTenure = 'Required';
    if (!formData.preferredEMI) newErrors.preferredEMI = 'Required';
    if (!formData.interestType) newErrors.interestType = 'Required';
    if (!formData.vehiclePrice) newErrors.vehiclePrice = 'Required';
    if (!formData.downPayment) newErrors.downPayment = 'Required';
    if (!formData.downPaymentSource) newErrors.downPaymentSource = 'Required';
    if (!formData.processingFeeMode) newErrors.processingFeeMode = 'Required';
    if (!formData.manufacturer) newErrors.manufacturer = 'Required';
    if (!formData.modelVariant) newErrors.modelVariant = 'Required';
    if (!formData.fuelType) newErrors.fuelType = 'Required';
    if (!formData.transmission) newErrors.transmission = 'Required';
    if (!formData.insuranceIncluded) newErrors.insuranceIncluded = 'Required';
    if (!formData.dealerName) newErrors.dealerName = 'Required';
    if (!formData.dealerCity) newErrors.dealerCity = 'Required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.employmentType) newErrors.employmentType = 'Required';
    if (!formData.monthlyNetIncome) newErrors.monthlyNetIncome = 'Required';
    if (!formData.otherMonthlyIncome) newErrors.otherMonthlyIncome = 'Required';
    if (!formData.monthlyLivingExpenses) newErrors.monthlyLivingExpenses = 'Required';
    if (!formData.existingLoanEMI) newErrors.existingLoanEMI = 'Required';
    if (!formData.creditCardOutstanding) newErrors.creditCardOutstanding = 'Required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors = {};
    if (!formData.bankName) newErrors.bankName = 'Required';
    if (!formData.accountNumber) newErrors.accountNumber = 'Required';
    if (!formData.ifscCode) newErrors.ifscCode = 'Required';
    if (!formData.accountType) newErrors.accountType = 'Required';
    if (!formData.preferredDebitDate) newErrors.preferredDebitDate = 'Required';
    if (!formData.autoDebitMode) newErrors.autoDebitMode = 'Required';
    if (!formData.carInsurance) newErrors.carInsurance = 'Required';
    if (!formData.loanProtectionCover) newErrors.loanProtectionCover = 'Required';
    if (!formData.creditBureauConsent) newErrors.creditBureauConsent = 'Required';
    if (!formData.kycConsent) newErrors.kycConsent = 'Required';
    if (!formData.termsAcceptance) newErrors.termsAcceptance = 'Required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleNext = () => {
    // Allow navigation without validation - removed restriction
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = () => {
    if (validateStep3()) {
      // Calculate eligibility
      const eligibleEMI = calculateEligibleEMI();
      const eligibleLoanAmount = calculateEligibleLoanAmount();
      
      alert(`Application submitted successfully!\n\nEligible EMI: ₹${eligibleEMI}\nEligible Loan Amount: ₹${eligibleLoanAmount}`);
      onClose();
    }
  };

  const calculateEligibleEMI = () => {
    const totalIncome = parseFloat(formData.monthlyNetIncome || 0) + parseFloat(formData.otherMonthlyIncome || 0);
    const totalExpenses = parseFloat(formData.monthlyLivingExpenses || 0) + 
                         parseFloat(formData.existingLoanEMI || 0) + 
                         parseFloat(formData.creditCardOutstanding || 0);
    const foir = 0.4; // 40% FOIR
    return Math.round((totalIncome - totalExpenses) * foir);
  };

  const calculateEligibleLoanAmount = () => {
    const eligibleEMI = calculateEligibleEMI();
    const rate = 0.10; // 10% annual interest
    const tenure = parseFloat(formData.loanTenure || 12);
    const monthlyRate = rate / 12;
    const numPayments = tenure;
    
    if (monthlyRate === 0) {
      return eligibleEMI * numPayments;
    }
    
    const loanAmount = eligibleEMI * ((1 - Math.pow(1 + monthlyRate, -numPayments)) / monthlyRate);
    return Math.round(loanAmount);
  };

  const calculateFOIR = () => {
    const totalIncome = parseFloat(formData.monthlyNetIncome || 0) + parseFloat(formData.otherMonthlyIncome || 0);
    const totalObligations = parseFloat(formData.monthlyLivingExpenses || 0) + 
                             parseFloat(formData.existingLoanEMI || 0) + 
                             parseFloat(formData.creditCardOutstanding || 0);
    if (totalIncome === 0) return 0;
    return ((totalObligations / totalIncome) * 100).toFixed(2);
  };

  const { isConnected, isSpeaking, callDuration, formatTime, disconnectCall } = useVoiceCall();
  const [isSpeakerHovered, setIsSpeakerHovered] = useState(false);

  return (
    <div className="car-loan-form-overlay" onClick={onClose}>
      <div className="car-loan-form-container" onClick={(e) => e.stopPropagation()}>
        {isConnected && (
          <div 
            className="form-voice-speaker"
            onMouseEnter={() => setIsSpeakerHovered(true)}
            onMouseLeave={() => setIsSpeakerHovered(false)}
          >
            <div className={`form-speaker-visualization ${isSpeaking ? 'speaking' : ''}`}>
              <div className="form-speaker-circle">
                <div className="form-speaker-center"></div>
                {isSpeaking && (
                  <>
                    <div className="form-audio-wave wave1"></div>
                    <div className="form-audio-wave wave2"></div>
                    <div className="form-audio-wave wave3"></div>
                    <div className="form-audio-wave wave4"></div>
                  </>
                )}
              </div>
            </div>
            
            <div className={`form-call-timer-display ${isSpeakerHovered ? 'expanded' : ''}`}>
              <span className="form-timer-value">{formatTime(callDuration)}</span>
              <span className="form-timer-label">Call Duration</span>
            </div>
            
            <div className={`form-end-call-overlay ${isSpeakerHovered ? 'expanded' : ''}`}>
              <button className="form-end-call-btn" onClick={disconnectCall}>
                <span className="form-end-call-icon">📞</span>
                <span className={`form-end-call-text ${isSpeakerHovered ? 'visible' : ''}`}>End Call</span>
              </button>
            </div>
          </div>
        )}
        
        <div className="form-header">
          <h2>Car Loan Application</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="form-progress">
          <div className={`progress-step ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}>
            <div className="step-number">1</div>
            <div className="step-label">Loan & Vehicle Details</div>
          </div>
          <div className={`progress-step ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}>
            <div className="step-number">2</div>
            <div className="step-label">Income & Repayment</div>
          </div>
          <div className={`progress-step ${currentStep >= 3 ? 'active' : ''}`}>
            <div className="step-number">3</div>
            <div className="step-label">Banking & Consent</div>
          </div>
        </div>
        
        {fillMode === 'auto' && (
          <div className="auto-fill-badge">
            <span className="badge-icon">⚡</span>
            <span>Auto-Fill Mode Active</span>
          </div>
        )}

        <div className="form-content">
          {currentStep === 1 && (
            <div className="form-step">
              <h3 className="form-step-title">📄 FORM 1: LOAN & VEHICLE DETAILS</h3>
              
              <div className="form-section">
                <h4>Loan Requirement</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label>Loan Purpose <span className="required">*</span></label>
                    <select name="loanPurpose" value={formData.loanPurpose} onChange={handleInputChange}>
                      <option value="">Select</option>
                      <option value="New">New</option>
                      <option value="Used">Used</option>
                      <option value="Refinance">Refinance</option>
                    </select>
                    {errors.loanPurpose && <span className="error">{errors.loanPurpose}</span>}
                  </div>
                  <div className="form-group">
                    <label>Loan Amount Required (₹) <span className="required">*</span></label>
                    <input type="number" name="loanAmount" value={formData.loanAmount} onChange={handleInputChange} placeholder="Enter amount" />
                    {errors.loanAmount && <span className="error">{errors.loanAmount}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Loan Tenure (12–84 months) <span className="required">*</span></label>
                    <input type="number" name="loanTenure" value={formData.loanTenure} onChange={handleInputChange} min="12" max="84" placeholder="Months" />
                    {errors.loanTenure && <span className="error">{errors.loanTenure}</span>}
                  </div>
                  <div className="form-group">
                    <label>Preferred EMI Range (₹) <span className="required">*</span></label>
                    <input type="number" name="preferredEMI" value={formData.preferredEMI} onChange={handleInputChange} placeholder="Enter EMI" />
                    {errors.preferredEMI && <span className="error">{errors.preferredEMI}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Interest Type <span className="required">*</span></label>
                    <select name="interestType" value={formData.interestType} onChange={handleInputChange}>
                      <option value="">Select</option>
                      <option value="Fixed">Fixed</option>
                      <option value="Floating">Floating</option>
                    </select>
                    {errors.interestType && <span className="error">{errors.interestType}</span>}
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h4>Funding Details</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label>Vehicle On-Road Price (₹) <span className="required">*</span></label>
                    <input type="number" name="vehiclePrice" value={formData.vehiclePrice} onChange={handleInputChange} placeholder="Enter price" />
                    {errors.vehiclePrice && <span className="error">{errors.vehiclePrice}</span>}
                  </div>
                  <div className="form-group">
                    <label>Down Payment Amount (₹) <span className="required">*</span></label>
                    <input type="number" name="downPayment" value={formData.downPayment} onChange={handleInputChange} placeholder="Enter amount" />
                    {errors.downPayment && <span className="error">{errors.downPayment}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Down Payment Source <span className="required">*</span></label>
                    <select name="downPaymentSource" value={formData.downPaymentSource} onChange={handleInputChange}>
                      <option value="">Select</option>
                      <option value="Savings">Savings</option>
                      <option value="Gift">Gift</option>
                      <option value="Asset Sale">Asset Sale</option>
                    </select>
                    {errors.downPaymentSource && <span className="error">{errors.downPaymentSource}</span>}
                  </div>
                  <div className="form-group">
                    <label>Processing Fee Mode <span className="required">*</span></label>
                    <select name="processingFeeMode" value={formData.processingFeeMode} onChange={handleInputChange}>
                      <option value="">Select</option>
                      <option value="Upfront">Upfront</option>
                      <option value="Deducted">Deducted</option>
                    </select>
                    {errors.processingFeeMode && <span className="error">{errors.processingFeeMode}</span>}
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h4>Vehicle Details</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label>Manufacturer <span className="required">*</span></label>
                    <input type="text" name="manufacturer" value={formData.manufacturer} onChange={handleInputChange} placeholder="Enter manufacturer" />
                    {errors.manufacturer && <span className="error">{errors.manufacturer}</span>}
                  </div>
                  <div className="form-group">
                    <label>Model & Variant <span className="required">*</span></label>
                    <input type="text" name="modelVariant" value={formData.modelVariant} onChange={handleInputChange} placeholder="Enter model" />
                    {errors.modelVariant && <span className="error">{errors.modelVariant}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Fuel Type <span className="required">*</span></label>
                    <select name="fuelType" value={formData.fuelType} onChange={handleInputChange}>
                      <option value="">Select</option>
                      <option value="Petrol">Petrol</option>
                      <option value="Diesel">Diesel</option>
                      <option value="Electric">Electric</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                    {errors.fuelType && <span className="error">{errors.fuelType}</span>}
                  </div>
                  <div className="form-group">
                    <label>Transmission <span className="required">*</span></label>
                    <select name="transmission" value={formData.transmission} onChange={handleInputChange}>
                      <option value="">Select</option>
                      <option value="Manual">Manual</option>
                      <option value="Automatic">Automatic</option>
                    </select>
                    {errors.transmission && <span className="error">{errors.transmission}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Insurance Included <span className="required">*</span></label>
                    <select name="insuranceIncluded" value={formData.insuranceIncluded} onChange={handleInputChange}>
                      <option value="">Select</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                    {errors.insuranceIncluded && <span className="error">{errors.insuranceIncluded}</span>}
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h4>Dealer Details</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label>Dealer Name <span className="required">*</span></label>
                    <input type="text" name="dealerName" value={formData.dealerName} onChange={handleInputChange} placeholder="Enter dealer name" />
                    {errors.dealerName && <span className="error">{errors.dealerName}</span>}
                  </div>
                  <div className="form-group">
                    <label>Dealer City <span className="required">*</span></label>
                    <input type="text" name="dealerCity" value={formData.dealerCity} onChange={handleInputChange} placeholder="Enter city" />
                    {errors.dealerCity && <span className="error">{errors.dealerCity}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Proforma Invoice Upload</label>
                    <input type="file" name="proformaInvoice" onChange={(e) => setFormData(prev => ({...prev, proformaInvoice: e.target.files[0]}))} accept=".pdf,.jpg,.jpeg,.png" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="form-step">
              <h3 className="form-step-title">📄 FORM 2: INCOME & REPAYMENT CAPACITY</h3>
              
              <div className="form-section">
                <h4>Income Details</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label>Employment Type <span className="required">*</span></label>
                    <select name="employmentType" value={formData.employmentType} onChange={handleInputChange}>
                      <option value="">Select</option>
                      <option value="Salaried">Salaried</option>
                      <option value="Self-Employed">Self-Employed</option>
                    </select>
                    {errors.employmentType && <span className="error">{errors.employmentType}</span>}
                  </div>
                  <div className="form-group">
                    <label>Monthly Net Income (₹) <span className="required">*</span></label>
                    <input type="number" name="monthlyNetIncome" value={formData.monthlyNetIncome} onChange={handleInputChange} placeholder="Enter income" />
                    {errors.monthlyNetIncome && <span className="error">{errors.monthlyNetIncome}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Other Monthly Income (₹) <span className="required">*</span></label>
                    <input type="number" name="otherMonthlyIncome" value={formData.otherMonthlyIncome} onChange={handleInputChange} placeholder="Enter income" />
                    {errors.otherMonthlyIncome && <span className="error">{errors.otherMonthlyIncome}</span>}
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h4>Expense & Obligations</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label>Monthly Living Expenses (₹) <span className="required">*</span></label>
                    <input type="number" name="monthlyLivingExpenses" value={formData.monthlyLivingExpenses} onChange={handleInputChange} placeholder="Enter expenses" />
                    {errors.monthlyLivingExpenses && <span className="error">{errors.monthlyLivingExpenses}</span>}
                  </div>
                  <div className="form-group">
                    <label>Existing Loan EMI (₹) <span className="required">*</span></label>
                    <input type="number" name="existingLoanEMI" value={formData.existingLoanEMI} onChange={handleInputChange} placeholder="Enter EMI" />
                    {errors.existingLoanEMI && <span className="error">{errors.existingLoanEMI}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Credit Card Outstanding (₹) <span className="required">*</span></label>
                    <input type="number" name="creditCardOutstanding" value={formData.creditCardOutstanding} onChange={handleInputChange} placeholder="Enter amount" />
                    {errors.creditCardOutstanding && <span className="error">{errors.creditCardOutstanding}</span>}
                  </div>
                </div>
              </div>

              <div className="form-section eligibility-section">
                <h4>Eligibility (Auto-Calculated)</h4>
                <div className="eligibility-display">
                  <div className="eligibility-item">
                    <span className="eligibility-label">Eligible EMI (₹)</span>
                    <span className="eligibility-value">{calculateEligibleEMI().toLocaleString('en-IN')}</span>
                  </div>
                  <div className="eligibility-item">
                    <span className="eligibility-label">FOIR %</span>
                    <span className="eligibility-value">{calculateFOIR()}%</span>
                  </div>
                  <div className="eligibility-item">
                    <span className="eligibility-label">Eligible Loan Amount (₹)</span>
                    <span className="eligibility-value">{calculateEligibleLoanAmount().toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="form-step">
              <h3 className="form-step-title">📄 FORM 3: BANKING, CONSENT & FINALIZATION</h3>
              
              <div className="form-section">
                <h4>Bank Details</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label>Bank Name <span className="required">*</span></label>
                    <input type="text" name="bankName" value={formData.bankName} onChange={handleInputChange} placeholder="Enter bank name" />
                    {errors.bankName && <span className="error">{errors.bankName}</span>}
                  </div>
                  <div className="form-group">
                    <label>Account Number <span className="required">*</span></label>
                    <input type="text" name="accountNumber" value={formData.accountNumber} onChange={handleInputChange} placeholder="Enter account number" />
                    {errors.accountNumber && <span className="error">{errors.accountNumber}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>IFSC Code <span className="required">*</span></label>
                    <input type="text" name="ifscCode" value={formData.ifscCode} onChange={handleInputChange} placeholder="Enter IFSC code" maxLength="11" />
                    {errors.ifscCode && <span className="error">{errors.ifscCode}</span>}
                  </div>
                  <div className="form-group">
                    <label>Account Type <span className="required">*</span></label>
                    <select name="accountType" value={formData.accountType} onChange={handleInputChange}>
                      <option value="">Select</option>
                      <option value="Savings">Savings</option>
                      <option value="Current">Current</option>
                    </select>
                    {errors.accountType && <span className="error">{errors.accountType}</span>}
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h4>EMI Setup</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label>Preferred Debit Date <span className="required">*</span></label>
                    <input type="number" name="preferredDebitDate" value={formData.preferredDebitDate} onChange={handleInputChange} min="1" max="31" placeholder="Day of month" />
                    {errors.preferredDebitDate && <span className="error">{errors.preferredDebitDate}</span>}
                  </div>
                  <div className="form-group">
                    <label>Auto-Debit Mode <span className="required">*</span></label>
                    <select name="autoDebitMode" value={formData.autoDebitMode} onChange={handleInputChange}>
                      <option value="">Select</option>
                      <option value="NACH">NACH</option>
                      <option value="ECS">ECS</option>
                    </select>
                    {errors.autoDebitMode && <span className="error">{errors.autoDebitMode}</span>}
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h4>Add-Ons</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label>Car Insurance <span className="required">*</span></label>
                    <select name="carInsurance" value={formData.carInsurance} onChange={handleInputChange}>
                      <option value="">Select</option>
                      <option value="Opt In">Opt In</option>
                      <option value="Opt Out">Opt Out</option>
                    </select>
                    {errors.carInsurance && <span className="error">{errors.carInsurance}</span>}
                  </div>
                  <div className="form-group">
                    <label>Loan Protection Cover <span className="required">*</span></label>
                    <select name="loanProtectionCover" value={formData.loanProtectionCover} onChange={handleInputChange}>
                      <option value="">Select</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                    {errors.loanProtectionCover && <span className="error">{errors.loanProtectionCover}</span>}
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h4>Declarations</h4>
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input type="checkbox" name="creditBureauConsent" checked={formData.creditBureauConsent} onChange={handleInputChange} />
                    <span>Credit Bureau Consent <span className="required">*</span></span>
                  </label>
                  {errors.creditBureauConsent && <span className="error">{errors.creditBureauConsent}</span>}
                </div>
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input type="checkbox" name="kycConsent" checked={formData.kycConsent} onChange={handleInputChange} />
                    <span>KYC & Data Privacy Consent <span className="required">*</span></span>
                  </label>
                  {errors.kycConsent && <span className="error">{errors.kycConsent}</span>}
                </div>
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input type="checkbox" name="termsAcceptance" checked={formData.termsAcceptance} onChange={handleInputChange} />
                    <span>Terms & Conditions Acceptance <span className="required">*</span></span>
                  </label>
                  {errors.termsAcceptance && <span className="error">{errors.termsAcceptance}</span>}
                </div>
              </div>

              <div className="form-section final-review">
                <h4>Final Review</h4>
                <div className="review-summary">
                  <div className="summary-item">
                    <span className="summary-label">EMI Summary</span>
                    <span className="summary-value">₹{formData.preferredEMI || '0'}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Total Repayment Amount</span>
                    <span className="summary-value">₹{((parseFloat(formData.preferredEMI || 0) * parseFloat(formData.loanTenure || 0))).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="form-footer">
          <div className="footer-left">
            {currentStep > 1 && (
              <button className="btn-secondary" onClick={handlePrevious}>
                Previous
              </button>
            )}
          </div>
          
          <div className="footer-center">
            <button 
              className="btn-auto-fill" 
              onClick={handleAutoFill}
              title="Auto-fill form with bank information (except complex fields)"
            >
              <span className="auto-fill-icon">⚡</span>
              <span>Auto-Fill by Bank Information</span>
            </button>
          </div>
          
          <div className="footer-right">
            {currentStep < 3 ? (
              <button className="btn-primary" onClick={handleNext}>
                Next
              </button>
            ) : (
              <button className="btn-primary" onClick={handleSubmit}>
                Submit Application
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarLoanForm;

