import React from 'react';

/**
 * Componente funcional para la barra de navegación superior de ParkControl.
 */
export const Navbar: React.FC = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">ParkControl</a>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" href="#">Vehículos</a>
            </li>
          </ul>
          <span className="navbar-text text-white">
            Módulo de Gestión Web
          </span>
        </div>
      </div>
    </nav>
  );
};