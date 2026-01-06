import React, { useState } from 'react';
import './LoansPage.css';
import CarLoanForm from './CarLoanForm';

const LoansPage = () => {
  const [showCarLoanForm, setShowCarLoanForm] = useState(false);

  const loanTypes = [
    {
      id: 1,
      name: 'Car loans',
      intro: 'Secure a better deal with a loan.',
      description: 'Get the wheels in motion with a car loan from Demo Bank and your next purchase could be just around the corner.',
      disclaimer: 'Subject to application, financial circumstances and borrowing history.',
      buttonText: 'See our loans',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2,
      name: 'Consolidate your debt',
      intro: 'Feel optimistic about your financial future',
      description: 'Take control of your borrowing by getting all your debts in one place with a Demo Bank loan.',
      disclaimer: 'Subject to application, financial circumstances and borrowing history.',
      buttonText: 'Personal loan for debt',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3,
      name: 'Home improvement loan',
      intro: 'Spruce up your property',
      description: 'Whether you\'d like a new kitchen or want to give your lounge a new lease of life, you could get more from your home.',
      disclaimer: 'Subject to application, financial circumstances and borrowing history.',
      buttonText: 'A loan for your home',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 4,
      name: 'Top up an existing loan',
      intro: 'Need a little extra?',
      description: 'If you have a Demo Bank loan but want more money, you could top it up or get another loan.',
      disclaimer: 'Subject to application, financial circumstances and borrowing history.',
      buttonText: 'Top up an existing loan',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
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
              <div className="loan-card-image">
                <img src={loan.image} alt={loan.name} />
              </div>
              
              <div className="loan-card-content">
                <h3 className="loan-card-title">{loan.name}</h3>
                <p className="loan-card-intro">{loan.intro}</p>
                <p className="loan-card-description">{loan.description}</p>
                <p className="loan-card-disclaimer">{loan.disclaimer}</p>
              </div>

              <div className="loan-card-footer">
                <button 
                  className="loan-cta-btn"
                  onClick={() => loan.id === 1 && setShowCarLoanForm(true)}
                >
                  {loan.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showCarLoanForm && (
        <CarLoanForm onClose={() => setShowCarLoanForm(false)} />
      )}
    </div>
  );
};

export default LoansPage;