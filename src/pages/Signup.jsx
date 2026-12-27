import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { registerUser } from '../api/authApi';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'buyer',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await registerUser(formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create your account">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-red-700">{error}</p>}

        <label className="block"><span className="label">Full name</span>
          <input type="text" name="name" autoComplete="name" value={formData.name} onChange={handleChange} className="field" required />
        </label>
        <label className="block"><span className="label">Email</span>
          <input type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} className="field" required />
        </label>
        <label className="block"><span className="label">Password</span>
          <input type="password" name="password" autoComplete="new-password" minLength="6" value={formData.password} onChange={handleChange} className="field" required />
        </label>
        <label className="block"><span className="label">I want to</span>
          <select name="role" value={formData.role} onChange={handleChange} className="field">
            <option value="buyer">Buy coupons</option>
            <option value="seller">Sell coupons</option>
          </select>
        </label>

        <button type="submit" disabled={loading} className="btn w-full">
          {loading ? 'Creating account...' : 'Sign up'}
        </button>

        <p className="text-center text-sm">
          Already have an account? <Link to="/login" className="font-bold text-brand underline">Log in</Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Signup;