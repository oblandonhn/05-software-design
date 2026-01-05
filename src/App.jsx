import React, { useState } from 'react';
import PatternViewer from './components/PatternViewer';
import { contentData } from './data';

function App() {
  const [selectedPattern, setSelectedPattern] = useState('factory-method');

  const patternOrder = [
    // Patrones Creacionales
    'factory-method', 'singleton', 'builder',
    // Patrones Estructurales
    'adapter', 'decorator', 'facade',
    // Patrones de Comportamiento
    'observer', 'strategy', 'command',
    // Code Smells: Bloaters
    'long-method', 'large-class', 'long-parameter-list',
    // Code Smells: OO Abusers
    'alternative-classes', 'refused-bequest', 'switch-statements',
    // Code Smells: Change Preventers
    'divergent-change', 'shotgun-surgery',
    // Code Smells: Dispensables
    'duplicate-code', 'lazy-class', 'data-class'
  ];

  const handleNextPattern = () => {
    const currentIndex = patternOrder.indexOf(selectedPattern);
    if (currentIndex < patternOrder.length - 1) {
      setSelectedPattern(patternOrder[currentIndex + 1]);
    }
  };

  const handlePrevPattern = () => {
    const currentIndex = patternOrder.indexOf(selectedPattern);
    if (currentIndex > 0) {
      setSelectedPattern(patternOrder[currentIndex - 1]);
    }
  };

  const currentIndex = patternOrder.indexOf(selectedPattern);
  const isFirstPattern = currentIndex === 0;
  const isLastPattern = currentIndex === patternOrder.length - 1;

  return (
    <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '30px', color: '#2c3e50' }}>
        <h1>Patrones de Diseño y Code Smells</h1>
      </header>
      
      <main>
        <div style={{ marginBottom: '20px', textAlign: 'right' }}>
            <label htmlFor="patterns" style={{ marginRight: '10px' }}>Seleccionar tema:</label>
            <select 
                id="patterns" 
                value={selectedPattern} 
                onChange={(e) => setSelectedPattern(e.target.value)}
                style={{ padding: '5px', fontSize: '1rem' }}
            >
                <optgroup label="Patrones Creacionales">
                    <option value="factory-method">Factory Method</option>
                    <option value="singleton">Singleton</option>
                    <option value="builder">Builder</option>
                </optgroup>
                <optgroup label="Patrones Estructurales">
                    <option value="adapter">Adapter</option>
                    <option value="decorator">Decorator</option>
                    <option value="facade">Facade</option>
                </optgroup>
                <optgroup label="Patrones de Comportamiento">
                    <option value="observer">Observer</option>
                    <option value="strategy">Strategy</option>
                    <option value="command">Command</option>
                </optgroup>
                <optgroup label="Code Smells: Bloaters">
                    <option value="long-method">Long Method</option>
                    <option value="large-class">Large Class</option>
                    <option value="long-parameter-list">Long Parameter List</option>
                </optgroup>
                <optgroup label="Code Smells: OO Abusers">
                    <option value="alternative-classes">Alternative Classes with Different Interfaces</option>
                    <option value="refused-bequest">Refused Bequest</option>
                    <option value="switch-statements">Switch Statements</option>
                </optgroup>
                <optgroup label="Code Smells: Change Preventers">
                    <option value="divergent-change">Divergent Change</option>
                    <option value="shotgun-surgery">Shotgun Surgery</option>
                </optgroup>
                <optgroup label="Code Smells: Dispensables">
                    <option value="duplicate-code">Duplicate Code</option>
                    <option value="lazy-class">Lazy Class</option>
                    <option value="data-class">Data Class</option>
                </optgroup>
            </select>
        </div>

        <PatternViewer 
            key={selectedPattern} 
            data={contentData[selectedPattern]} 
            onNextPattern={handleNextPattern}
            onPrevPattern={handlePrevPattern}
            isFirstPattern={isFirstPattern}
            isLastPattern={isLastPattern}
        />
      </main>
    </div>
  );
}

export default App;
