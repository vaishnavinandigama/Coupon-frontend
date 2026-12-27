import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadCoupon, extractCoupon } from '../api/couponApi';
import Navbar from '../components/Navbar';

const UploadCoupon = () => {
  const [formData, setFormData] = useState({
    code: '',
    brand: '',
    category: 'shopping',
    discountValue: '',
    expiryDate: '',
    termsAndConditions: '',
    price: '',
  });
  const [screenshot, setScreenshot] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState('');

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    setScreenshot(file);
    if (!file) return;

    setNote('Reading your screenshot...');
    try {
      const fields = await extractCoupon(file);
      // Fill only empty boxes, so nothing the seller typed gets overwritten.
      setFormData((current) => {
        const next = { ...current };
        Object.entries(fields).forEach(([key, value]) => {
          if (value && (!next[key] || key === 'category')) next[key] = value;
        });
        return next;
      });
      setNote('Please check every field before submitting. Auto-fill can make mistakes.');
    } catch (err) {
      setNote('Could not read the screenshot. Please fill in the fields yourself.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!screenshot) {
      setError('Please upload a screenshot');
      return;
    }

    setLoading(true);

    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    data.append('screenshot', screenshot);

    try {
      await uploadCoupon(data);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard/seller'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="max-w-xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Upload a Coupon</h1>

        {error && <p className="text-red-500 mb-4">{error}</p>}
        {success && <p className="text-green-600 mb-4">Coupon submitted for verification!</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="code" placeholder="Coupon Code" value={formData.code} onChange={handleChange} className="w-full border p-2 rounded" required />
          <input name="brand" placeholder="Brand" value={formData.brand} onChange={handleChange} className="w-full border p-2 rounded" required />

          <select name="category" value={formData.category} onChange={handleChange} className="w-full border p-2 rounded">
            <option value="food">Food</option>
            <option value="shopping">Shopping</option>
            <option value="travel">Travel</option>
            <option value="electronics">Electronics</option>
            <option value="entertainment">Entertainment</option>
            <option value="other">Other</option>
          </select>

          <input name="discountValue" placeholder="Discount (e.g. 20% off)" value={formData.discountValue} onChange={handleChange} className="w-full border p-2 rounded" required />
          <input type="date" name="expiryDate" value={formData.expiryDate} onChange={handleChange} className="w-full border p-2 rounded" required />
          <textarea name="termsAndConditions" placeholder="Terms and conditions" value={formData.termsAndConditions} onChange={handleChange} className="w-full border p-2 rounded" />
          <input type="number" name="price" placeholder="Price (₹)" value={formData.price} onChange={handleChange} className="w-full border p-2 rounded" required />

          <div>
            <label className="block text-sm text-gray-600 mb-1">Screenshot Proof</label>
            <input type="file" accept="image/*" onChange={handleFileChange} className="w-full" required />
            {note && <p className="text-sm text-gray-600 mt-2">{note}</p>}
          </div>

          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 disabled:bg-blue-300">
            {loading ? 'Uploading...' : 'Submit Coupon'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadCoupon;