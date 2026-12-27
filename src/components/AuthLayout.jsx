import { Link } from 'react-router-dom';

const AuthLayout = ({ title, children }) => (
  <div className="grid min-h-screen lg:grid-cols-2">
    <aside className="flex flex-col justify-between gap-8 bg-ink p-8 text-white lg:p-12">
      <Link to="/marketplace" className="font-display text-2xl font-extrabold">Coupon</Link>
      <div>
        <p className="max-w-md font-display text-4xl font-extrabold leading-tight lg:text-5xl">
          That coupon you won’t use is worth something to someone
        </p>
        <div aria-hidden="true" className="mt-8 hidden w-64 -rotate-3 rounded-2xl bg-marigold p-6 text-ink lg:block">
          <p className="font-display text-5xl font-extrabold">50% off</p>
          <p className="mt-4 border-t-2 border-dashed border-ink/40 pt-3 font-bold">Your next pizza</p>
        </div>
      </div>
      <p className="hidden text-white/60 lg:block">Buy and sell unused coupons.</p>
    </aside>

    <main className="flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-sm">
        <h1 className="mb-6 text-3xl font-extrabold">{title}</h1>
        {children}
      </div>
    </main>
  </div>
);

export default AuthLayout;