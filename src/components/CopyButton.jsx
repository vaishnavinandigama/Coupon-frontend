import { useState } from 'react';

const CopyButton = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button onClick={copy} className="rounded-lg border border-ink/20 px-4 py-1.5 text-sm font-bold hover:border-ink">
      {copied ? 'Copied' : 'Copy code'}
    </button>
  );
};

export default CopyButton;