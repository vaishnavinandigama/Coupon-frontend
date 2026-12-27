import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getSellerDashboard } from '../api/dashboardApi';
import Navbar from '../components/Navbar';
import CouponCard from '../components/CouponCard';
import Stat from '../components/Stat';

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
      <main className="mx-auto max-w-6xl px-5 py-10">
        <h1 className="mb-6 text-3xl font-extrabold">My listings</h1>

        {!data ? (
          <p className="panel p-6">Could not load your listings. Log in again and retry.</p>
        ) : (
          <>
            <div className="mb-8 grid grid-cols-3 gap-3 sm:gap-4">
              <Stat label="Listed" value={data.totalUploads} />
              <Stat label="Sold" value={data.totalSold} />
              <Stat label="Earned" value={`₹${data.totalEarnings}`} />
            </div>

            {data.coupons.length === 0 ? (
              <div className="panel p-10 text-center">
                <p className="mb-4">You haven’t listed a coupon yet.</p>
                <Link to="/upload" className="btn inline-block">Sell a coupon</Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {data.coupons.map((coupon) => (
                  <CouponCard key={coupon._id} coupon={coupon} showStatus />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default SellerDashboard;