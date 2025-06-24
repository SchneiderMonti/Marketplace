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
                <Route path="/" element={<HomePage />} />           {/*Either Login or choose a game!*/}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/logout" element={<Logout />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/users/update" element={<UpdateUser />} />
                <Route path="/minis/game/:id" element={<Marketplace />} />          {/*User browse though games, filter, search and look at detail Pages*/}
                <Route path="/minis/:id" element={<MiniById />} />          {/*Detailed Minis. Users can place bids, send requests, look at bidding history*/}
                <Route path="/minis/request" element={<Requests />} />          {/*Users see when others want to buy their miniatures*/}
                <Route path="/minis/sell" element={<MySellList />} />           {/*Users see their own Miniatures*/}
                <Route path="/minis/outRequest" element={<OutRequest />} />         {/*Users see on which Miniatures they have sent requests*/}
                <Route path="/minis/sold" element={<SoldItems />} />            {/*Users see what Miniatures they have sold*/}
                <Route path="/minis/bought" element={<BoughtItems />} />            {/*Users see what Miniatures the have bought!*/}
                <Route path="/minis/add" element={<UploadMini />} />            {/*Users can upload their miniatures!*/}
                <Route path="/minis/:id/update" element={<UpdateMiniature />} />            {/*Users can update their own miniatures!*/}
                {/* Catch-all 404 route */}
                <Route path="*" element={<NotFoundPage />} />           {/*Used as a fallback whenever a route is entered that is not known*/}
            </Routes>
            <ToastContainer position="bottom-right" autoClose={3000} />             {/*A small fun module that allows for pop ups on the page!*/}
        </Router>
        </UserProvider>
            )
}

export default App
