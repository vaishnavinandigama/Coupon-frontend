import { useState, useEffect } from 'react';
import { getBuyerDashboard } from '../api/dashboardApi';
import Navbar from '../components/Navbar';

const BuyerDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getBuyerDashboard();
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
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">My Purchases</h1>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white shadow rounded p-4 text-center">
            <p className="text-gray-500 text-sm">Total Purchases</p>
            <p className="text-2xl font-bold">{data.totalPurchases}</p>
          </div>
          <div className="bg-white shadow rounded p-4 text-center">
            <p className="text-gray-500 text-sm">Total Spent</p>
            <p className="text-2xl font-bold">₹{data.totalSpent}</p>
          </div>
        </div>

        <div className="space-y-4">
          {data.purchases.map((order) => (
            <div key={order._id} className="bg-white shadow rounded p-4 flex justify-between items-center">
              <div>
                <p className="font-bold">{order.coupon.brand}</p>
                <p className="text-sm text-gray-500">{order.coupon.discountValue}</p>
                <p className="font-mono font-bold mt-1">Code: {order.coupon.code}</p>
                <p className="text-sm text-gray-500">
                 Expires: {new Date(order.coupon.expiryDate).toLocaleDateString()}
                </p>
              </div>
              <p className="font-semibold">₹{order.amount}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BuyerDashboard;