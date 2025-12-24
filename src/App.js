import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import styled from 'styled-components';
import Button from './Style/Button';
import { AuthContext } from './config/AuthContext';
import Auth from './pages/Auth';
import HomePage from './pages/HomePage';
import ClassePage from './pages/ClassePage';
import DashboardPage from './pages/DashboardPage';
// Dans App.js, ajoutez l'import
import MembersPage from './pages/Membre';

const StyledNavLink = styled.a`
  text-decoration: none;
  color: inherit;
  cursor: pointer;
`;

function App() {
  const { user, logout } = useContext(AuthContext);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <nav className="fixed top-0 w-full bg-white shadow-md z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex-shrink-0">
                <StyledNavLink href={user ? "/dashboard" : "/"} className="text-2xl font-bold text-indigo-600">
                  UniShare
                </StyledNavLink>
              </div>

              <div className="hidden md:block">
                <div className="ml-10 flex items-center space-x-4">
                  {user ? (
                    <>
                      <StyledNavLink href="/dashboard">
                        <Button>Dashboard</Button>
                      </StyledNavLink>
                      <StyledNavLink href="/classe">
                        <Button>cours</Button>
                      </StyledNavLink>
                      <div className="flex items-center ml-4">
                        <span className="text-gray-700 mr-2">{user.name}</span>
                        <Button onClick={logout}>Déconnexion</Button>
                      </div>
                    </>
                  ) : (
                    <>
                      <StyledNavLink href="/">
                        <Button>Accueil</Button>
                      </StyledNavLink>
                      <StyledNavLink href="/auth">
                        <Button>Connexion</Button>
                      </StyledNavLink>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </nav>

        <div className="pt-16"> {/* Ajouter un padding-top pour compenser la navbar fixe */}
          <Routes>
            <Route
              path="/"
              element={user ? <Navigate to="/dashboard" /> : <HomePage />}
            />
            <Route
              path="/auth"
              element={user ? <Navigate to="/dashboard" /> : <Auth />}
            />
            <Route
              path="/dashboard"
              element={user ? <DashboardPage /> : <Navigate to="/auth" />}
            />
            <Route
              path="/classe"
              element={user ? <ClassePage /> : <Navigate to="/auth" />}
            />
            {/* Ajoutez la nouvelle route dans le composant Routes */}
            <Route
              path="/membre"
              element={user ? <MembersPage /> : <Navigate to="/auth" />}
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;