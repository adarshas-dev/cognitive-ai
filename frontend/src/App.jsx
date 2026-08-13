import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  Navigate,
} from "react-router-dom";

import UploadPage from "./pages/UploadPage";
import StudyPage from "./pages/StudyPage";
import QuizPage from "./pages/QuizPage";
import { useTheme } from "./context/ThemeContext";

import Footer from "./componentes/common/Footer";
import Navbar from "./componentes/common/Navbar";
import MainLayout from "./layout/MainLayout";
import DashboardPage from "./pages/DashboardPage";
import DocumentsPage from "./pages/DocumentsPage";
import ProtectedRoute from "./routes/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import PublicRoute from "./componentes/auth/PublicRoute";
import Layout from "./layout/MainLayout";
import PublicLayout from "./layout/PublicLayout";
import AuthLayout from "./layout/AuthLayout";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import VerifyEmailPage from "./pages/VerifyEmailPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ==========================
       LANDING PAGE
  ========================== */}

        <Route element={<PublicLayout />}>
          <Route path="/" element={<UploadPage />} />
        </Route>

        {/* ==========================
       AUTHENTICATION
  ========================== */}

        <Route element={<AuthLayout />}>
          <Route
            path="/login"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />

          <Route
            path="/register"
            element={
              <PublicRoute>
                <RegisterPage />
              </PublicRoute>
            }
          />
        </Route>

        <Route path="/verify-email" element={<VerifyEmailPage />} />

        {/* ==========================
       APPLICATION
  ========================== */}

        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            }
          />

          <Route path="/dashboard" element={<DashboardPage />} />

          <Route path="/upload" element={<UploadPage />} />

          <Route path="/documents" element={<DocumentsPage />} />

          <Route path="/study/:documentId" element={<StudyPage />} />

          <Route path="/quiz/:documentId" element={<QuizPage />} />
        </Route>

        {/* ==========================
       FALLBACK
  ========================== */}

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
