export const CATEGORIES = {
  food: { label: 'Food', color: 'bg-[#ffd9c2] text-[#7a2600]' },
  shopping: { label: 'Shopping', color: 'bg-[#ffd3e4] text-[#80103f]' },
  travel: { label: 'Travel', color: 'bg-[#c9ecff] text-[#05456b]' },
  electronics: { label: 'Electronics', color: 'bg-[#dcd6ff] text-[#2c1b8c]' },
  entertainment: { label: 'Entertainment', color: 'bg-[#ffe9a8] text-[#624500]' },
  other: { label: 'Other', color: 'bg-[#cdf2df] text-[#0b5233]' },
};

export const category = (key) => CATEGORIES[key] || CATEGORIES.other;

export const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });