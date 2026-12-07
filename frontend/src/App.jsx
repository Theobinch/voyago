import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import SignupPage from './pages/signup/SignupPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/inscription" replace />} />
        <Route path="/inscription" element={<SignupPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
