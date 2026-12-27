import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCouponById } from '../api/couponApi';
import { startPurchase, verifyPayment, cancelPurchase } from '../api/orderApi';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import CopyButton from '../components/CopyButton';
import { category, formatDate } from '../utils/coupon';

const loadCheckout = () =>
  new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = resolve;
    script.onerror = () => {
      script.remove();
      reject(new Error('Could not load Razorpay'));
    };
    document.body.appendChild(script);
  });

const CouponDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [coupon, setCoupon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);
  const [error, setError] = useState('');
  const [purchasedOrder, setPurchasedOrder] = useState(null);

  useEffect(() => {
    const fetchCoupon = async () => {
      try {
        const data = await getCouponById(id);
        setCoupon(data.coupon);
      } catch (err) {
        setError('Coupon not found');
      } finally {
        setLoading(false);
      }
    };

    fetchCoupon();
  }, [id]);

  const handlePurchase = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setPurchasing(true);
    setError('');

    try {
      await loadCheckout();
      const checkout = await startPurchase(id);

      new window.Razorpay({
        key: checkout.keyId,
        order_id: checkout.razorpayOrderId,
        amount: checkout.amount,
        currency: checkout.currency,
        name: 'Coupon Marketplace',
        description: coupon.brand,
        timeout: 540, // seconds, shorter than the 10 minute hold
        handler: async (payment) => {
          try {
            setPurchasedOrder(await verifyPayment(payment));
          } catch (err) {
            setError(err.response?.data?.message || 'Payment could not be verified');
          } finally {
            setPurchasing(false);
          }
        },
        modal: {
          ondismiss: async () => {
            setPurchasing(false);
            await cancelPurchase(checkout.razorpayOrderId).catch(() => {});
          },
        },
      }).open();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Purchase failed');
      setPurchasing(false);
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (error && !coupon) return <p className="p-6 text-red-600">{error}</p>;

  const { label, color } = category(coupon.category);

  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-xl px-5 py-10">
        <div className={`${color} rounded-t-3xl px-8 py-10`}>
          <p className="font-medium">{label}</p>
          <p className="mt-3 font-display text-6xl font-extrabold leading-none break-words">{coupon.discountValue}</p>
          <h1 className="mt-4 text-2xl font-semibold">{coupon.brand}</h1>
        </div>

        <div className="rounded-b-3xl border border-t-0 border-ink/10 bg-white">
          <div className="tear" />
          <div className="p-8">
            <dl className="flex justify-between gap-4">
              <div>
                <dt className="text-sm text-ink/60">Valid till</dt>
                <dd className="text-lg font-bold">{formatDate(coupon.expiryDate)}</dd>
              </div>
              <div className="text-right">
                <dt className="text-sm text-ink/60">Price</dt>
                <dd className="text-lg font-bold">₹{coupon.price}</dd>
              </div>
            </dl>

            {coupon.termsAndConditions && <p className="mt-5 text-ink/70">{coupon.termsAndConditions}</p>}
            {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-red-700">{error}</p>}

            {purchasedOrder ? (
              <div className="mt-6 rounded-2xl border-2 border-dashed border-brand p-5 text-center">
                <p className="font-medium">Purchase successful. Your code:</p>
                <p className="my-2 font-mono text-3xl font-bold tracking-wider break-all">{purchasedOrder.coupon.code}</p>
                <CopyButton text={purchasedOrder.coupon.code} />
              </div>
            ) : (
              <button onClick={handlePurchase} disabled={purchasing} className="btn mt-6 w-full text-lg">
                {purchasing ? 'Processing...' : `Buy for ₹${coupon.price}`}
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CouponDetails;