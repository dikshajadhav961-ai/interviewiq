import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"; // Added Navigate
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Registration from "./Pages/Registration";
import InterviewSession from "./Pages/InterviewSession";
import ResultPage from "./Pages/Result";
import AdminDashboard from "./Pages/AdminDashboard";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import UserDashboard from "./Pages/UserDashboard";
import ForgotPassword from "./Pages/ForgotPassword";
import Dashboard from "./Pages/Dashboard";
import Logo from "./Components/Logo";
import Hero from "./Pages/Hero";
import Features from "./Pages/Features";
import Cart from "./Pages/Cart";
import Payment from "./Pages/Payment";

// --- PROTECTED ROUTE COMPONENT ---
const ProtectedRoute = ({ children, allowedRole, userRole, isLoggedIn }) => {
  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  // .toUpperCase() lagane se "user" aur "USER" ka jhagda khatam ho jayega
  if (allowedRole && userRole?.toUpperCase() !== allowedRole.toUpperCase()) {
    console.log("Mismatch! DB Role:", userRole, "Required:", allowedRole); // Debugging ke liye
    return <Navigate to="/Home" />;
  }
  
  return children;
};

function App() {
  
  const authStatus = !!localStorage.getItem("token"); 
  const Role = localStorage.getItem("role"); 

  return (
    <>
      <BrowserRouter>
        {/* 2. Pass the logic results to your Navbar component */}
        <Navbar isLoggedIn={authStatus} role={Role} />

        <Routes>
          <Route index element={<Home />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/Registration" element={<Registration />} />
          
          {/* Protected User Route */}
          <Route path="/UserDashboard" element={
            <ProtectedRoute isLoggedIn={authStatus} userRole={Role} allowedRole="USER">
              <UserDashboard />
            </ProtectedRoute>
          } />

          {/* Protected Admin Route */}
          <Route path="/AdminDashboard" element={
            <ProtectedRoute isLoggedIn={authStatus} userRole={Role} allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/InterviewSession" element={<InterviewSession />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/ForgotPassword" element={<ForgotPassword/>} />
          <Route path="/Dashboard" element={<Dashboard/>} />
          <Route path="/Logo" element={Logo}/>
          <Route path="/Hero" element={Hero}/>
          <Route path="/Features" element={Features}/>
          <Route path="/Cart" element={Cart}/>
          <Route path="/Payment" element={Payment}/>
        </Routes>

        <Footer/>
      </BrowserRouter>
    </>
  );
}

export default App;