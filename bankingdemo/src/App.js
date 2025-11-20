import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import MainContent from './components/MainContent';
import AccessibilityIcon from './components/AccessibilityIcon';
import HelpAgentButton from './components/HelpAgent/HelpAgentButton';
import LoansPage from './components/HelpAgent/Loans/LoansPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <MainContent />
            </>
          } />
          <Route path="/loans" element={<LoansPage />} />
        </Routes>
        <AccessibilityIcon />
        <HelpAgentButton />
      </div>
    </Router>
  );
}

export default App;