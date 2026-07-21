import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom"
import LoginPage from './pages/client/LoginPage';
import HomePage from './pages/client/HomePage';
import Dashboard from './pages/client/Dashboard';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>

  );
}

export default App;
