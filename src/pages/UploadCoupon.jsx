import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadCoupon, extractCoupon } from '../api/couponApi';
import Navbar from '../components/Navbar';
import { CATEGORIES } from '../utils/coupon';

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
      <main className="mx-auto max-w-xl px-5 py-10">
        <h1 className="text-3xl font-extrabold">Sell a coupon</h1>
        <p className="mt-1 mb-6 text-ink/60">Add the screenshot first and we’ll fill in what we can read.</p>

        {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-red-700">{error}</p>}
        {success && <p className="mb-4 rounded-xl bg-green-50 p-3 text-green-800">Coupon submitted for verification.</p>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="rounded-2xl border-2 border-dashed border-brand/50 bg-white p-5">
            <label htmlFor="screenshot" className="label">Coupon screenshot</label>
            <input id="screenshot" type="file" accept="image/*" onChange={handleFileChange} required
              className="w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-ink file:px-4 file:py-2 file:font-bold file:text-white" />
            {note && <p role="status" className="mt-3 text-sm text-ink/70">{note}</p>}
          </div>

          <div className="panel grid gap-4 p-5 sm:grid-cols-2">
            <label><span className="label">Brand</span>
              <input name="brand" placeholder="Domino's" value={formData.brand} onChange={handleChange} className="field" required />
            </label>
            <label><span className="label">Category</span>
              <select name="category" value={formData.category} onChange={handleChange} className="field">
                {Object.entries(CATEGORIES).map(([key, c]) => <option key={key} value={key}>{c.label}</option>)}
              </select>
            </label>
            <label><span className="label">Discount</span>
              <input name="discountValue" placeholder="50% off" value={formData.discountValue} onChange={handleChange} className="field" required />
            </label>
            <label><span className="label">Expiry date</span>
              <input type="date" name="expiryDate" value={formData.expiryDate} onChange={handleChange} className="field" required />
            </label>
            <label><span className="label">Coupon code</span>
              <input name="code" placeholder="PIZZA50" value={formData.code} onChange={handleChange} className="field font-mono" required />
            </label>
            <label><span className="label">Your price (₹)</span>
              <input type="number" min="1" name="price" placeholder="49" value={formData.price} onChange={handleChange} className="field" required />
            </label>
            <label className="sm:col-span-2"><span className="label">Terms and conditions</span>
              <textarea name="termsAndConditions" rows="3" placeholder="Valid on medium and large pizzas" value={formData.termsAndConditions} onChange={handleChange} className="field" />
            </label>
          </div>

          <button type="submit" disabled={loading} className="btn w-full text-lg">
            {loading ? 'Submitting...' : 'Submit coupon'}
          </button>
        </form>
      </main>
    </div>
  );
};

export default UploadCoupon;