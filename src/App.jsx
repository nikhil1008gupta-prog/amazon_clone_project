import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Home from './components/Home.jsx';

function App() {
  return (
    <div className="app">
      {/* Header is outside Routes so it always renders */}
      <Header />
      
      {/* Routes decide what page to show */}
      <Routes>
        <Route path="/" element={<Home />} />
        {/* We will add a /checkout route here later! */}
        
      </Routes>
    </div>
  );
}

export default App;