import React from 'react';
import './MainContent.css';

const MainContent = () => {
  return (
    <section className="main-content">
      <div className="content-container">
        <h2 className="content-heading">Welcome to Online Banking Demo!</h2>
        <p className="content-text">
          You made a great choice. Your banking is about to get more convenient, 
          with 24/7 access to your accounts wherever you have an internet connection. 
          And it's always free.
        </p>
        <p className="content-cta">Click on the links below for a Demo!</p>
      </div>
    </section>
  );
};

export default MainContent;