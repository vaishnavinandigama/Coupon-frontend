import { Link } from 'react-router-dom';

const CouponCard = ({ coupon }) => {
  return (
    <Link
      to={`/coupon/${coupon._id}`}
      className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition block"
    >
      <div className="w-full h-40 bg-blue-50 text-blue-600 text-4xl font-bold flex items-center justify-center">
        {coupon.brand.charAt(0).toUpperCase()}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg">{coupon.brand}</h3>
        <p className="text-gray-500 text-sm capitalize">{coupon.category}</p>
        <p className="text-green-600 font-semibold mt-1">{coupon.discountValue}</p>
        <p className="text-gray-800 font-bold mt-2">₹{coupon.price}</p>
      </div>
    </Link>
  );
};

export default CouponCard;