import React, { useState } from 'react';
import './LoansPage.css';

const LoansPage = () => {
  const [selectedLoan, setSelectedLoan] = useState(null);

  const loanTypes = [
    {
      id: 1,
      name: 'Harmony Personal Loan',
      description: 'Quick and easy personal loans for salaried employees with competitive interest rates',
      icon: '💰',
      button1: 'More Information',
      button2: 'Apply now',
      hasTwoButtons: true,
      requirements: [
        'Minimum age: 21 years',
        'Maximum age: 60 years',
        'Minimum salary: $25,000 per annum',
        'Employment: Minimum 1 year in current job',
        'Credit score: 650 or above',
        'Valid government-issued ID',
        'Salary account with our bank',
        'Last 3 months salary slips'
      ],
      features: [
        'Loan amount up to $100,000',
        'Competitive interest rates starting from 8.5%',
        'Flexible repayment tenure: 12 to 60 months',
        'Quick approval within 24 hours',
        'No collateral required',
        'Minimal documentation',
        'Online application process',
        'Prepayment options available'
      ]
    },
    {
      id: 2,
      name: 'Instant Approval Express Loan',
      description: 'Get pre-approved loans instantly with just 4 simple steps',
      icon: '💰',
      button1: 'More Information',
      button2: 'Avail Now',
      hasTwoButtons: true,
      requirements: [
        'Pre-approved customers only',
        'Active bank account for 6+ months',
        'Regular income source',
        'Good credit history',
        'Valid email and mobile number',
        'KYC documents completed',
        'No existing loan defaults',
        'Minimum monthly income: $2,000'
      ],
      features: [
        'Instant approval in 4 clicks',
        'Pre-approved loan offers',
        'Digital application process',
        'No physical documents required',
        'Funds disbursed within 2 hours',
        'Loan amount up to $50,000',
        'Interest rates from 9.5%',
        'Flexible EMI options'
      ]
    },
    {
      id: 3,
      name: 'Loan Terms & Conditions',
      description: 'Review important terms and conditions for all our loan products',
      icon: '📄',
      button1: 'More Information',
      button2: 'Apply Now',
      hasTwoButtons: true,
      requirements: [
        'Read and understand all terms',
        'Accept terms and conditions',
        'Provide accurate information',
        'Maintain good credit standing',
        'Timely repayment of EMIs',
        'Inform bank of any changes',
        'Comply with bank policies',
        'Valid documentation required'
      ],
      features: [
        'Transparent terms and conditions',
        'Clear interest rate structure',
        'Flexible repayment options',
        'No hidden charges',
        'Easy loan closure process',
        'Customer support available',
        'Online access to loan details',
        'Regular updates and notifications'
      ]
    },
    {
      id: 4,
      name: 'Digital Quick Credit',
      description: 'Fully digital loan process for salaried customers with instant approval',
      icon: '⚡',
      button1: 'More Information',
      button2: null,
      hasTwoButtons: false,
      requirements: [
        'Salaried employee',
        'Age: 23 to 58 years',
        'Minimum work experience: 6 months',
        'Monthly salary: $1,500 or more',
        'Credit score: 600+',
        'Valid PAN card',
        'Aadhaar card (if applicable)',
        'Bank statements for last 3 months'
      ],
      features: [
        '100% digital application',
        'Instant approval process',
        'Loan amount: $5,000 to $200,000',
        'Interest rates from 10.5%',
        'Tenure: 6 to 48 months',
        'Zero paperwork',
        '24/7 online application',
        'Quick disbursement'
      ]
    }
  ];

  return (
    <div className="loans-page">
      <div className="loans-hero">
        <div className="loans-hero-content">
          <h1>Loan Products</h1>
          <p>From simple personal loans to complex commercial financing</p>
        </div>
      </div>

      <div className="loans-container">
        <div className="loans-grid">
          {loanTypes.map(loan => (
            <div 
              key={loan.id} 
              className="loan-card"
            >
              <div className="loan-card-icon">
                <span className="icon-symbol">{loan.icon}</span>
              </div>
              
              <div className="loan-card-content">
                <h3 className="loan-card-title">{loan.name}</h3>
                <div className="loan-separator"></div>
                <p className="loan-card-description">{loan.description}</p>
              </div>

              <div className="loan-card-footer">
                {loan.hasTwoButtons ? (
                  <>
                    <button className="more-info-btn" onClick={() => setSelectedLoan(loan)}>
                      {loan.button1}
                    </button>
                    <button className="apply-btn">
                      {loan.button2}
                    </button>
                  </>
                ) : (
                  <button className="more-info-btn single-btn" onClick={() => setSelectedLoan(loan)}>
                    {loan.button1}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedLoan && (
        <div className="loan-modal-overlay" onClick={() => setSelectedLoan(null)}>
          <div className="loan-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedLoan(null)}>×</button>
            
            <div className="modal-header">
              <div className="modal-icon">{selectedLoan.icon}</div>
              <div>
                <h2>{selectedLoan.name}</h2>
              </div>
            </div>

            <div className="modal-content">
              <p className="modal-description">{selectedLoan.description}</p>
              
              <div className="modal-section">
                <h3>Requirements</h3>
                <ul className="requirements-list">
                  {selectedLoan.requirements && selectedLoan.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h3>Features</h3>
                <ul className="features-list">
                  {selectedLoan.features && selectedLoan.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setSelectedLoan(null)}>
                Close
              </button>
              <button className="btn-primary">
                Apply Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoansPage;