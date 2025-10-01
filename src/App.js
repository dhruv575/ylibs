import React, { useState, useEffect } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import logo from './Logo.png';
import { Shuffle } from 'lucide-react';
import './App.css';

const buzzWords = [
  'Figma', 'Airbnb', 'Netflix', 'Notion', 'Discord', 'Vercel',
  'LLMs', 'Agentic AI', 'GPT', 'Machine Learning', 'RAG',
  'Vector Search', 'Computer Vision', 'Fine-Tuning', 'AI Agents', 'Generative AI'
];

const industries = [
  'Defense', 'Finance', 'Health', 'Education', 'Clean Energy',
  'Space', 'Agriculture', 'Property', 'Legal', 'Insurance',
  'Construction', 'Manufacturing', 'Logistics', 'Supply Chain', 'Cybersecurity',
  'Energy', 'Transportation', 'Climate', 'Biotech', 'Government',
  'Developer Tools', 'Sales & Marketing', 'HR', 'Recruiting', 'Web3',
  'Gaming', 'Remote Work', 'Travel', 'Real Estate', 'Wellness',
  'Mental Health', 'Bombing Children', 'Subjugating Workers', 'Censorship', 'Terrorism', 
  'Guiding Missiles', "Raising Rent", "Laying off Workers", "Taking Candy from Babies", 
  
];

function App() {
  const [currentBuzzWord, setCurrentBuzzWord] = useState('');
  const [currentIndustry, setCurrentIndustry] = useState('');
  const [generatedTagline, setGeneratedTagline] = useState('');
  const [isSpinning, setIsSpinning] = useState(false);

  useEffect(() => {
    // Only spin if no tagline has been generated yet
    if (generatedTagline) return;

    const buzzInterval = setInterval(() => {
      setCurrentBuzzWord(buzzWords[Math.floor(Math.random() * buzzWords.length)]);
    }, 100);

    const industryInterval = setInterval(() => {
      setCurrentIndustry(industries[Math.floor(Math.random() * industries.length)]);
    }, 100);

    return () => {
      clearInterval(buzzInterval);
      clearInterval(industryInterval);
    };
  }, [generatedTagline]);

  const generateTagline = () => {
    setIsSpinning(true);
    setTimeout(() => {
      const buzz = buzzWords[Math.floor(Math.random() * buzzWords.length)];
      const industry = industries[Math.floor(Math.random() * industries.length)];
      setCurrentBuzzWord(buzz);
      setCurrentIndustry(industry);
      setGeneratedTagline(`${buzz} for ${industry}`);
      setIsSpinning(false);
    }, 1500);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="header-content">
            <img src={logo} alt="Y Combinator Logo" className="header-logo" />
            <h1 className="header-title">Y-Libs</h1>
          </div>
          <p className="header-subtitle">
            Generate the perfect YC startup tagline
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-container">
          {/* Spinning Words Display */}
          <div className="cards-grid">
            {/* Left Side - Companies & AI Buzzwords */}
            <Card className="spinning-card">
              <CardHeader className="card-header-gradient">
                <CardTitle className="card-title-orange">
                  <span className="emoji">🚀</span> Company / Technology
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="spinning-word-container">
                  <p className={`spinning-word ${isSpinning ? 'spinning' : ''}`}>
                    {currentBuzzWord}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Right Side - Industries & Categories */}
            <Card className="spinning-card">
              <CardHeader className="card-header-gradient">
                <CardTitle className="card-title-orange">
                  <span className="emoji">🎯</span> Industry
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="spinning-word-container">
                  <p className={`spinning-word ${isSpinning ? 'spinning' : ''}`}>
                    {currentIndustry}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Generate Button */}
          <div className="button-container">
            <Button
              onClick={generateTagline}
              disabled={isSpinning}
              size="lg"
              className="generate-button"
            >
              <Shuffle className="button-icon" />
              {isSpinning ? 'Generating...' : 'Generate Tagline'}
            </Button>
          </div>

          {/* Generated Tagline Display */}
          {generatedTagline && (
            <Card className="result-card">
              <CardHeader className="result-header">
                <CardTitle className="result-title">
                  Your YC Startup Idea 💡
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="result-content">
                  <p className="result-tagline">
                    {generatedTagline}
                  </p>
                  <p className="result-subtitle">
                    Now go build the next unicorn! 🦄
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Footer Note */}
          <div className="footer-note">
            <p className="footer-quote">
              "Make something people want... or at least something that sounds cool"
            </p>
            <p className="footer-credit">
              Built with React • Not affiliated with Y Combinator
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
