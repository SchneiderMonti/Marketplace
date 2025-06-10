import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './components/HomePage'
import LoginPage from './components/LoginPage'
import "./App.css"
import RegisterPage from "./components/RegisterPage.jsx";
import Marketplace from "./components/Marketplace.jsx";
import UploadMini from "./components/UploadMini.jsx";


function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/minis" element={<Marketplace />} />
                <Route path={"/minis/add"} element={<UploadMini />} />
            </Routes>
        </Router>
    )
}

export default App
