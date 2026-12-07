import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import SignupPage from './pages/signup/SignupPage.jsx';
import LoginPage from './pages/login/LoginPage.jsx';
import ForgotPasswordPage from './pages/forgot-password/ForgotPasswordPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/signup" replace />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
