import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import AddCandidate from './pages/AddCandidate';

function Dashboard() {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Sistema ATS - Panel de Reclutador</h1>
      </header>
      <main className="dashboard-main">
        <div className="dashboard-content">
          <h2>Bienvenido al Sistema de Gestión de Candidatos</h2>
          <p>Administra y organiza tus procesos de reclutamiento de manera eficiente.</p>
          
          <div className="dashboard-actions">
            <Link to="/add-candidate" className="btn btn-primary-large">
              Añadir Candidato
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add-candidate" element={<AddCandidate />} />
      </Routes>
    </Router>
  );
}

export default App;
