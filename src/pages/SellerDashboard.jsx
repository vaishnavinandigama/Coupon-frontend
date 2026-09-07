import { useState, useEffect } from 'react';
import { getSellerDashboard } from '../api/dashboardApi';
import Navbar from '../components/Navbar';
import CouponCard from '../components/CouponCard';

const SellerDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getSellerDashboard();
        setData(result);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Seller Dashboard</h1>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white shadow rounded p-4 text-center">
            <p className="text-gray-500 text-sm">Total Uploads</p>
            <p className="text-2xl font-bold">{data.totalUploads}</p>
          </div>
          <div className="bg-white shadow rounded p-4 text-center">
            <p className="text-gray-500 text-sm">Total Sold</p>
            <p className="text-2xl font-bold">{data.totalSold}</p>
          </div>
          <div className="bg-white shadow rounded p-4 text-center">
            <p className="text-gray-500 text-sm">Total Earnings</p>
            <p className="text-2xl font-bold">₹{data.totalEarnings}</p>
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-4">Your Coupons</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.coupons.map((coupon) => (
            <CouponCard key={coupon._id} coupon={coupon} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;