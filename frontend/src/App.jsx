import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './components/HomePage'
import LoginPage from './components/LoginPage'
import "./App.css"
import RegisterPage from "./components/RegisterPage.jsx";
import Marketplace from "./components/Marketplace.jsx";
import UploadMini from "./components/UploadMini.jsx";
import { UserProvider } from './components/UserContext.jsx';
import MiniById from "./components/MiniDetail.jsx";
import MySellList from "./components/MySellList.jsx";
import UpdateUser from "./components/UpdateUser.jsx";
import Logout from "./components/Logout.jsx";
import OutRequest from "./components/OutRequest.jsx";
import SoldItems from "./components/SoldItems.jsx";
import Requests from "./components/Requests.jsx";
import BoughtItems from "./components/BoughtItems.jsx";
import UpdateMiniature from "./components/UpdateMiniature.jsx";
import NotFoundPage from "./components/NotFoundPage.jsx";


import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function App() {
    return (
        <UserProvider>
        <Router>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/logout" element={<Logout />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/users/update" element={<UpdateUser />} />
                <Route path="/minis/game/:id" element={<Marketplace />} />
                <Route path="/minis/:id" element={<MiniById />} />
                <Route path="/minis/request" element={<Requests />} />
                <Route path="/minis/sell" element={<MySellList />} />
                <Route path="/minis/outRequest" element={<OutRequest />} />
                <Route path="/minis/sold" element={<SoldItems />} />
                <Route path="/minis/bought" element={<BoughtItems />} />
                <Route path="/minis" element={<Marketplace />} />
                <Route path="/minis/add" element={<UploadMini />} />
                <Route path="/minis/:id/update" element={<UpdateMiniature />} />
                {/* Catch-all 404 route */}
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
            <ToastContainer position="bottom-right" autoClose={3000} />
        </Router>
        </UserProvider>
            )
}

export default App
