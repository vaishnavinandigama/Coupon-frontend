const Stat = ({ label, value }) => (
  <div className="panel p-4 sm:p-5">
    <p className="text-sm text-ink/60">{label}</p>
    <p className="font-display text-3xl font-extrabold">{value}</p>
  </div>
);

export default Stat;