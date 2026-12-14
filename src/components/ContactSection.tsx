import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/resumeData';

interface ContactSectionProps {
  onOpenContact: () => void;
}

export default function ContactSection({ onOpenContact }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(
    null
  );

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <div className="rounded-3xl bg-[#F5F5F6] dark:bg-[#141417] border border-black/[0.04] dark:border-white/[0.07] p-7 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-xl">
          <p className="text-[13px] font-normal text-[#71717A] dark:text-[#A1A1AA]">
            Contact
          </p>
          <h2 className="mt-2 text-3xl sm:text-[2.4rem] font-normal tracking-[-0.03em] leading-[1.12] text-[#111111] dark:text-white">
            Open to Software Engineer &amp; Full-Stack roles.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.65] text-[#52525B] dark:text-[#A1A1AA]">
            Reach out directly by email, phone, or LinkedIn to discuss engineering
            opportunities, full-stack collaboration, or research work.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2.5 pl-2 pr-5 py-2 rounded-full bg-[#111111] dark:bg-white text-white dark:text-[#111111] text-[13.5px] font-medium whitespace-nowrap shrink-0 hover:bg-[#27272A] dark:hover:bg-zinc-200 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
            >
              <span className="w-7 h-7 rounded-full bg-white dark:bg-[#111111] text-[#111111] dark:text-white flex items-center justify-center shrink-0">
                <Mail className="w-3.5 h-3.5" strokeWidth={1.9} />
              </span>
              <span>Send a message</span>
            </button>

            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white dark:bg-[#1C1C21] text-[#111111] dark:text-zinc-100 text-[13.5px] font-medium border border-black/[0.07] dark:border-white/[0.08] hover:bg-[#EAEAEF] dark:hover:bg-[#27272E] transition-colors whitespace-nowrap shrink-0"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.8} />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 min-w-[260px]">
          <div className="rounded-2xl bg-white dark:bg-[#0D0D10] border border-black/[0.05] dark:border-white/[0.07] px-5 py-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-[11.5px] text-[#71717A] dark:text-[#A1A1AA]">
                Email
              </p>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-[14px] font-medium text-[#111111] dark:text-white hover:underline underline-offset-4"
              >
                {PERSONAL_INFO.email}
              </a>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
              aria-label="Copy email address"
              className="w-8 h-8 rounded-full bg-[#F5F5F6] dark:bg-[#18181B] text-[#111111] dark:text-zinc-200 flex items-center justify-center hover:bg-[#E7E7EA] dark:hover:bg-[#27272A] transition-colors cursor-pointer shrink-0"
            >
              {copiedField === 'email' ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#0D0D10] border border-black/[0.05] dark:border-white/[0.07] px-5 py-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-[11.5px] text-[#71717A] dark:text-[#A1A1AA]">
                Phone
              </p>
              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                className="text-[14px] font-mono-tabular font-medium text-[#111111] dark:text-white hover:underline underline-offset-4"
              >
                {PERSONAL_INFO.phone}
              </a>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
              aria-label="Copy phone number"
              className="w-8 h-8 rounded-full bg-[#F5F5F6] dark:bg-[#18181B] text-[#111111] dark:text-zinc-200 flex items-center justify-center hover:bg-[#E7E7EA] dark:hover:bg-[#27272A] transition-colors cursor-pointer shrink-0"
            >
              {copiedField === 'phone' ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
