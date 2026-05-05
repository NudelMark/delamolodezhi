import { ArrowUp } from 'lucide-react';

function ScrollTopButton() {
  return (
    <button
      type="button"
      className="scroll-top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
    >
      <ArrowUp size={28} strokeWidth={1.7} />
    </button>
  );
}

export default ScrollTopButton;
