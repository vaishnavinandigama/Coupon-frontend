import { Link } from 'react-router-dom';
import { category, formatDate } from '../utils/coupon';

const CouponCard = ({ coupon, showStatus = false }) => {
  const { label, color } = category(coupon.category);

  return (
    <Link to={`/coupon/${coupon._id}`} className="group block">
      <div className={`${color} rounded-t-2xl px-5 pt-4 pb-6`}>
        <div className="flex items-center justify-between gap-2 text-sm font-medium">
          <span>{label}</span>
          {showStatus && <span className="rounded-full bg-white/80 px-2 py-0.5 capitalize">{coupon.status}</span>}
        </div>
        <p className="mt-4 font-display text-4xl font-extrabold leading-none break-words">{coupon.discountValue}</p>
      </div>
      <div className="rounded-b-2xl border border-t-0 border-ink/10 bg-white group-hover:border-brand">
        <div className="tear" />
        <div className="flex items-end justify-between gap-3 p-5">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-semibold">{coupon.brand}</h3>
            {coupon.expiryDate && <p className="text-sm text-ink/60">Valid till {formatDate(coupon.expiryDate)}</p>}
          </div>
          <p className="shrink-0 rounded-lg bg-ink px-3 py-1.5 font-bold text-white group-hover:bg-brand">₹{coupon.price}</p>
        </div>
      </div>
    </Link>
  );
};

export default CouponCard;