import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4 shadow-sm">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">
          "🚗 "ParkControl"
        </a>
        <span className="navbar-text text-light">
          Módulo Integrado de Gestión
        </span>
      </div>
    </nav>
  );
};