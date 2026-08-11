import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { AuthProvider } from './contexts/AuthContext';
import MainLayout from './components/Layout/MainLayout';
import LandingPage from './pages/LandingPage';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import HeartPrediction from './pages/Predictions/HeartPrediction';
import DiabetesPrediction from './pages/Predictions/DiabetesPrediction';
import CancerPrediction from './pages/Predictions/CancerPrediction';
import PredictionHistory from './pages/History/PredictionHistory';
import Profile from './pages/Profile/Profile';

const App = () => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#e53e3e',
          colorBgContainer: '#ffffff',
          borderRadius: 8,
          fontFamily: "'Inter', sans-serif",
        },
      }}
    >
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/predict/heart" element={<HeartPrediction />} />
              <Route path="/predict/diabetes" element={<DiabetesPrediction />} />
              <Route path="/predict/cancer" element={<CancerPrediction />} />
              <Route path="/history" element={<PredictionHistory />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Navigate to="/profile" replace />} />
            </Route>
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ConfigProvider>
  );
};

export default App;
