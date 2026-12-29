import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { STUDIO_EMAIL } from '../data/projects';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState<'Brand' | 'Print' | 'Digital' | 'Spatial'>('Brand');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setScope('Brand');
    setMessage('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/90 backdrop-blur-sm p-4 sm:p-8"
    >
      <div className="w-full max-w-2xl bg-[#141417] border border-[#2A2A2E] rounded-[4px] p-6 sm:p-10 flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#2A2A2E]">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] text-[#A1A1AA] tracking-wide">
              Shanghai · Tokyo · {STUDIO_EMAIL}
            </span>
            <h2
              id="contact-modal-title"
              className="text-[24px] sm:text-[32px] font-semibold leading-tight tracking-tight text-white"
            >
              Start a conversation
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="p-2 text-[#A1A1AA] hover:text-white transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 flex flex-col gap-5">
            <p className="text-[22px] sm:text-[26px] font-medium leading-snug text-white">
              Inquiry received. We will respond within two business days.
            </p>
            <p className="text-[15px] text-[#A1A1AA] leading-relaxed max-w-lg">
              Thank you, {name}. A brief summary has been recorded for your {scope.toLowerCase()} inquiry at{' '}
              <span className="text-white">{email}</span>.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-5 py-2.5 text-[13px] font-medium bg-white text-[#0E0E10] rounded-full hover:bg-[#D4D4D8] transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                Return to studio
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-2">
                <span className="text-[12px] text-[#A1A1AA]">Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="bg-[#09090B] border border-[#2A2A2E] focus:border-white px-3.5 py-2.5 text-[14px] text-white placeholder-[#71717A] outline-none rounded-[2px] transition-colors duration-150"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[12px] text-[#A1A1AA]">Email</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="bg-[#09090B] border border-[#2A2A2E] focus:border-white px-3.5 py-2.5 text-[14px] text-white placeholder-[#71717A] outline-none rounded-[2px] transition-colors duration-150"
                />
              </label>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[12px] text-[#A1A1AA]">Discipline</span>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Project discipline">
                {(['Brand', 'Print', 'Digital', 'Spatial'] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={scope === item}
                    onClick={() => setScope(item)}
                    className={`px-4 py-1.5 text-[12px] rounded-full border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      scope === item
                        ? 'bg-white text-[#0E0E10] border-white'
                        : 'bg-transparent text-white border-[#2A2A2E] hover:border-white'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex flex-col gap-2">
              <span className="text-[12px] text-[#A1A1AA]">Project brief</span>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about timeline, deliverables, and context."
                className="bg-[#09090B] border border-[#2A2A2E] focus:border-white px-3.5 py-2.5 text-[14px] text-white placeholder-[#71717A] outline-none rounded-[2px] resize-none transition-colors duration-150"
              />
            </label>

            <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#2A2A2E]">
              <button
                type="button"
                onClick={onClose}
                className="text-[13px] text-[#A1A1AA] hover:text-white underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-[13px] font-medium bg-white text-[#0E0E10] rounded-full hover:bg-[#D4D4D8] transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                Send inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
