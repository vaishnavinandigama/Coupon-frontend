import { useState, useEffect } from 'react';
import { getCoupons } from '../api/couponApi';
import Navbar from '../components/Navbar';
import CouponCard from '../components/CouponCard';

const Marketplace = () => {
  const [coupons, setCoupons] = useState([]);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoupons = async () => {
      setLoading(true);
      try {
        const data = await getCoupons({ category, search });
        setCoupons(data.coupons);
      } catch (err) {
        console.error('Failed to fetch coupons', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCoupons();
  }, [category, search]);

  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Browse Coupons</h1>

        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Search brand or discount..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-2 rounded flex-1"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">All Categories</option>
            <option value="food">Food</option>
            <option value="shopping">Shopping</option>
            <option value="travel">Travel</option>
            <option value="electronics">Electronics</option>
            <option value="entertainment">Entertainment</option>
            <option value="other">Other</option>
          </select>
        </div>

        {loading ? (
          <p>Loading coupons...</p>
        ) : coupons.length === 0 ? (
          <p className="text-gray-500">No coupons found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coupons.map((coupon) => (
              <CouponCard key={coupon._id} coupon={coupon} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Marketplace;