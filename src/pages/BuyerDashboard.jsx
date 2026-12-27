import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBuyerDashboard } from '../api/dashboardApi';
import Navbar from '../components/Navbar';
import Stat from '../components/Stat';
import CopyButton from '../components/CopyButton';
import { category, formatDate } from '../utils/coupon';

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
      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="mb-6 text-3xl font-extrabold">My purchases</h1>

        {!data ? (
          <p className="panel p-6">Could not load your purchases. Log in again and retry.</p>
        ) : (
          <>
            <div className="mb-8 grid grid-cols-2 gap-4">
              <Stat label="Coupons bought" value={data.totalPurchases} />
              <Stat label="Total spent" value={`₹${data.totalSpent}`} />
            </div>

            {data.purchases.length === 0 && (
              <div className="panel p-10 text-center">
                <p className="mb-4">Nothing bought yet.</p>
                <Link to="/marketplace" className="btn inline-block">Browse coupons</Link>
              </div>
            )}

            <div className="space-y-4">
              {data.purchases.filter((order) => order.coupon).map((order) => (
                <div key={order._id} className="panel flex flex-col overflow-hidden sm:flex-row">
                  <div className={`${category(order.coupon.category).color} flex items-center justify-center p-5 text-center sm:w-44`}>
                    <p className="font-display text-2xl font-extrabold">{order.coupon.discountValue}</p>
                  </div>
                  <div className="flex-1 p-5">
                    <div className="flex justify-between gap-3">
                      <h2 className="text-lg font-semibold">{order.coupon.brand}</h2>
                      <p className="font-bold">₹{order.amount}</p>
                    </div>
                    <p className="text-sm text-ink/60">Valid till {formatDate(order.coupon.expiryDate)}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <code className="rounded-lg border-2 border-dashed border-brand px-3 py-1 text-lg font-bold">{order.coupon.code}</code>
                      <CopyButton text={order.coupon.code} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default BuyerDashboard;