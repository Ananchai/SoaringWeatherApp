import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import RoutePlanner from './components/RoutePlanner';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/planner" element={<RoutePlanner />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
