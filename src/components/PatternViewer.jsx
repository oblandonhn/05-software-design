import React, { useState, useEffect } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import confetti from 'canvas-confetti';

const PatternViewer = ({ data, onNextPattern, onPrevPattern, isFirstPattern, isLastPattern }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [isInteractionSolved, setIsInteractionSolved] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState(null);
  const [clickedLine, setClickedLine] = useState(null);

  const currentStep = data.steps[stepIndex];
  const hasInteraction = !!currentStep.interaction;

  // Reset interaction state when step changes
  useEffect(() => {
    setIsInteractionSolved(false);
    setFeedbackMessage(null);
    setClickedLine(null);
  }, [stepIndex, data]);

  const handleNext = () => {
    if (hasInteraction && !isInteractionSolved) return;

    if (stepIndex < data.steps.length - 1) {
      const nextIndex = stepIndex + 1;
      setStepIndex(nextIndex);
    } else if (onNextPattern && !isLastPattern) {
      onNextPattern();
    }
  };

  const handlePrev = () => {
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
    } else if (onPrevPattern && !isFirstPattern) {
      onPrevPattern();
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stepIndex, isInteractionSolved, hasInteraction, data, isFirstPattern, isLastPattern, onNextPattern, onPrevPattern]);

  const handleLineClick = (lineNumber) => {
    if (!hasInteraction || isInteractionSolved) return;

    setClickedLine(lineNumber);
    
    const target = currentStep.interaction.targetLine;
    const isCorrect = Array.isArray(target) ? target.includes(lineNumber) : lineNumber === target;

    if (isCorrect) {
      setIsInteractionSolved(true);
      setFeedbackMessage({ type: 'success', text: currentStep.interaction.successMessage });
      confetti({
        particleCount: 30,
        spread: 40,
        origin: { y: 0.5 },
        colors: ['#2ecc71']
      });
    } else {
      setFeedbackMessage({ type: 'error', text: 'Esa línea no es la causa principal del problema. Intenta de nuevo.' });
    }
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ 
        display: 'flex', 
        gap: '20px', 
        backgroundColor: 'white', 
        padding: '20px', 
        borderRadius: '8px', 
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
        minHeight: '400px'
      }}>
        {/* Info Panel */}
        <div style={{ flex: 1, paddingRight: '20px', borderRight: '1px solid #eee' }}>
          {data.category && (
            <span className="category-badge">{data.category}</span>
          )}
          <h2>{currentStep.title}</h2>
          <p>{currentStep.description}</p>
          <div style={{ 
            marginTop: '20px', 
            padding: '10px', 
            backgroundColor: '#ecf0f1', 
            borderLeft: '4px solid #3498db',
            fontSize: '0.9em'
          }}>
            <strong>Resumen:</strong> {currentStep.summary}
          </div>

          {/* Interaction Feedback Panel */}
          {hasInteraction && (
            <div style={{
              marginTop: '20px',
              padding: '15px',
              borderRadius: '6px',
              backgroundColor: isInteractionSolved ? '#d4edda' : '#fff3cd',
              border: `1px solid ${isInteractionSolved ? '#c3e6cb' : '#ffeeba'}`,
              color: isInteractionSolved ? '#155724' : '#856404',
              transition: 'all 0.3s'
            }}>
              <strong>{isInteractionSolved ? '¡Completado!' : 'Desafío:'}</strong>
              <p style={{ margin: '5px 0 0' }}>
                {isInteractionSolved 
                  ? feedbackMessage?.text 
                  : feedbackMessage?.type === 'error' 
                    ? feedbackMessage.text 
                    : currentStep.interaction.instruction}
              </p>
            </div>
          )}
        </div>

        {/* Visual/Code Panel */}
        <div style={{ flex: 1.5, display: 'flex', flexDirection: 'column' }}>
          <div style={{ borderRadius: '4px', overflow: 'hidden', flexGrow: 1, position: 'relative' }}>
            <SyntaxHighlighter 
              key={stepIndex}
              language="javascript" 
              style={vscDarkPlus}
              customStyle={{ margin: 0, height: '100%', fontSize: '14px' }}
              showLineNumbers={true}
              wrapLines={true}
              lineProps={(lineNumber) => {
                const style = { display: 'block', width: '100%' };
                
                if (hasInteraction && !isInteractionSolved) {
                    style.cursor = 'pointer';
                }

                if (currentStep.highlightLines && currentStep.highlightLines.includes(lineNumber)) {
                  if (!hasInteraction) {
                     return { style, className: 'highlight-line' };
                  }
                }

                if (hasInteraction) {
                    if (lineNumber === clickedLine) {
                         style.backgroundColor = isInteractionSolved ? 'rgba(46, 204, 113, 0.3)' : 'rgba(231, 76, 60, 0.3)';
                    }
                    
                    const target = currentStep.interaction.targetLine;
                    const isTarget = Array.isArray(target) ? target.includes(lineNumber) : lineNumber === target;
                    
                    if (isInteractionSolved && isTarget) {
                         style.backgroundColor = 'rgba(46, 204, 113, 0.3)';
                    }
                }

                return { 
                    style, 
                    onClick: () => handleLineClick(lineNumber)
                };
              }}
            >
              {currentStep.code}
            </SyntaxHighlighter>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', marginTop: '20px' }}>
        <button 
          onClick={handlePrev} 
          disabled={stepIndex === 0 && isFirstPattern}
          style={{
            padding: '10px 20px',
            backgroundColor: (stepIndex === 0 && isFirstPattern) ? '#bdc3c7' : '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: (stepIndex === 0 && isFirstPattern) ? 'not-allowed' : 'pointer',
            fontSize: '1rem'
          }}
        >
          {stepIndex === 0 ? 'Tema Anterior' : 'Anterior'}
        </button>

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {data.steps.map((_, idx) => (
            <div 
              key={idx}
              onClick={() => {
                if (idx < stepIndex) {
                    setStepIndex(idx);
                } else if (idx === stepIndex + 1 && (!hasInteraction || isInteractionSolved)) {
                     setStepIndex(idx);
                }
              }}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: idx === stepIndex ? '#3498db' : '#ecf0f1',
                border: `1px solid ${idx === stepIndex ? '#2980b9' : '#bdc3c7'}`,
                cursor: idx < stepIndex || (idx === stepIndex + 1 && (!hasInteraction || isInteractionSolved)) ? 'pointer' : 'not-allowed',
                transition: 'all 0.3s',
                transform: idx === stepIndex ? 'scale(1.2)' : 'scale(1)'
              }}
              title={`Paso ${idx + 1}`}
            />
          ))}
        </div>

        <button 
          onClick={handleNext} 
          disabled={(stepIndex === data.steps.length - 1 && isLastPattern) || (hasInteraction && !isInteractionSolved)}
          style={{
            padding: '10px 20px',
            backgroundColor: ((stepIndex === data.steps.length - 1 && isLastPattern) || (hasInteraction && !isInteractionSolved)) ? '#bdc3c7' : '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: ((stepIndex === data.steps.length - 1 && isLastPattern) || (hasInteraction && !isInteractionSolved)) ? 'not-allowed' : 'pointer',
            fontSize: '1rem',
            opacity: (hasInteraction && !isInteractionSolved) ? 0.6 : 1
          }}
          title={hasInteraction && !isInteractionSolved ? "Completa el desafío para continuar" : ""}
        >
          {hasInteraction && !isInteractionSolved ? 'Resuelve el desafío' : (stepIndex === data.steps.length - 1 ? 'Siguiente Tema' : 'Siguiente')}
        </button>
      </div>
    </div>
  );
};

export default PatternViewer;
