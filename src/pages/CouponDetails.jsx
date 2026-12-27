import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCouponById } from '../api/couponApi';
import { startPurchase, verifyPayment, cancelPurchase } from '../api/orderApi';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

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
  if (error && !coupon) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div>
      <Navbar />
      <div className="max-w-2xl mx-auto p-6">
        <div className="w-full h-64 bg-blue-50 text-blue-600 text-6xl font-bold flex items-center justify-center rounded-lg mb-4">
          {coupon.brand.charAt(0).toUpperCase()}
        </div>

        <h1 className="text-2xl font-bold">{coupon.brand}</h1>
        <p className="text-gray-500 capitalize">{coupon.category}</p>
        <p className="text-green-600 font-semibold text-lg mt-2">{coupon.discountValue}</p>
        <p className="text-gray-700 mt-2">Expires: {new Date(coupon.expiryDate).toLocaleDateString()}</p>
        <p className="text-2xl font-bold mt-4">₹{coupon.price}</p>

        {error && <p className="text-red-500 mt-4">{error}</p>}

        {purchasedOrder ? (
          <div className="bg-green-50 border border-green-300 p-4 rounded mt-6">
            <p className="font-semibold text-green-700">Purchase successful!</p>
            <p className="mt-2">Your coupon code:</p>
            <p className="text-xl font-mono font-bold mt-1">{purchasedOrder.coupon.code}</p>
          </div>
        ) : (
          <button
            onClick={handlePurchase}
            disabled={purchasing}
            className="w-full bg-blue-600 text-white p-3 rounded mt-6 hover:bg-blue-700 disabled:bg-blue-300"
          >
            {purchasing ? 'Processing...' : `Buy for ₹${coupon.price}`}
          </button>
        )}
      </div>
    </div>
  );
};

export default CouponDetails;