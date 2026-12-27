import { useState, useEffect } from 'react';
import { getCoupons } from '../api/couponApi';
import Navbar from '../components/Navbar';
import CouponCard from '../components/CouponCard';
import { CATEGORIES } from '../utils/coupon';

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

  const chips = [['', 'All'], ...Object.entries(CATEGORIES).map(([key, c]) => [key, c.label])];

  return (
    <div>
      <Navbar />

      <header className="bg-ink pb-10 text-white">
        <div className="mx-auto max-w-6xl px-5 pt-8">
          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
            Unused coupons, at a fraction of the price
          </h1>
          <input
            type="search"
            aria-label="Search coupons"
            placeholder="Try “pizza under 100” or “sneakers”"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mt-6 w-full max-w-2xl rounded-2xl bg-white px-5 py-4 text-lg text-ink placeholder:text-ink/40"
          />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {chips.map(([key, label]) => (
            <button
              key={label}
              onClick={() => setCategory(key)}
              aria-pressed={category === key}
              className={`rounded-full border px-4 py-2 font-medium ${category === key ? 'border-ink bg-ink text-white' : 'border-ink/15 bg-white hover:border-ink'}`}
            >
              {label}
            </button>
          ))}
        </div>

        {loading && coupons.length === 0 ? (
          <p className="text-ink/60">Loading coupons...</p>
        ) : coupons.length === 0 ? (
          <div className="panel p-10 text-center">
            <h2 className="text-xl font-semibold">No coupons match that yet</h2>
            <p className="mt-1 text-ink/60">Try a shorter search or choose another category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coupons.map((coupon) => (
              <CouponCard key={coupon._id} coupon={coupon} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Marketplace;