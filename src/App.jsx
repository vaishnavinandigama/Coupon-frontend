import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Marketplace from './pages/Marketplace';
import CouponDetails from './pages/CouponDetails';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/marketplace" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route path="/coupon/:id" element={<CouponDetails />} />
    </Routes>
  );
}

export default App;