import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/resumeData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-white dark:bg-[#111114] border border-black/[0.08] dark:border-white/[0.1] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[12.5px] text-[#71717A] dark:text-[#A1A1AA]">
              Contact
            </p>
            <h3
              id="contact-modal-title"
              className="mt-1 text-2xl font-normal tracking-[-0.025em] text-[#111111] dark:text-white"
            >
              Get in touch with {PERSONAL_INFO.firstName}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="w-9 h-9 rounded-full bg-[#F5F5F6] dark:bg-[#1E1E24] text-[#111111] dark:text-white flex items-center justify-center hover:bg-[#E7E7EA] dark:hover:bg-[#2A2A32] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F5F5F6] dark:bg-[#18181D] px-4 py-3">
          <div className="text-[13px]">
            <span className="text-[#71717A] dark:text-[#A1A1AA]">Direct: </span>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="font-medium text-[#111111] dark:text-white hover:underline underline-offset-4"
            >
              {PERSONAL_INFO.email}
            </a>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#111111] dark:text-zinc-200 hover:opacity-75 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-2xl bg-[#F5F5F6] dark:bg-[#18181D] p-5 text-[14px] text-[#111111] dark:text-zinc-200 space-y-3">
            <p className="font-medium">Your email client should open shortly.</p>
            <p className="text-[#52525B] dark:text-zinc-400">
              If it did not open automatically, copy{' '}
              <span className="font-medium text-[#111111] dark:text-white">
                {PERSONAL_INFO.email}
              </span>{' '}
              above or call{' '}
              <span className="font-mono-tabular">{PERSONAL_INFO.phone}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setMessage('');
                onClose();
              }}
              className="mt-2 px-4 py-2 rounded-full bg-[#111111] dark:bg-white text-white dark:text-[#111111] text-[13px] font-medium cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-[12.5px] font-medium text-[#52525B] dark:text-zinc-300 mb-1.5"
              >
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full rounded-xl bg-[#F5F5F6] dark:bg-[#18181D] border border-black/[0.06] dark:border-white/[0.08] px-3.5 py-2.5 text-[14px] text-[#111111] dark:text-white placeholder:text-[#9CA3AF] focus:outline-2 focus:outline-[#111111] dark:focus:outline-white"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-[12.5px] font-medium text-[#52525B] dark:text-zinc-300 mb-1.5"
              >
                Your email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl bg-[#F5F5F6] dark:bg-[#18181D] border border-black/[0.06] dark:border-white/[0.08] px-3.5 py-2.5 text-[14px] text-[#111111] dark:text-white placeholder:text-[#9CA3AF] focus:outline-2 focus:outline-[#111111] dark:focus:outline-white"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[12.5px] font-medium text-[#52525B] dark:text-zinc-300 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role or project..."
                className="w-full rounded-xl bg-[#F5F5F6] dark:bg-[#18181D] border border-black/[0.06] dark:border-white/[0.08] px-3.5 py-2.5 text-[14px] text-[#111111] dark:text-white placeholder:text-[#9CA3AF] resize-none focus:outline-2 focus:outline-[#111111] dark:focus:outline-white"
              />
            </div>

            <div className="pt-2 flex items-center justify-between gap-4">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[13px] text-[#6B7280] dark:text-zinc-400 hover:text-[#111111] dark:hover:text-white"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#111111] dark:bg-white text-white dark:text-[#111111] text-[13.5px] font-medium hover:bg-[#27272A] dark:hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                Compose email
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
