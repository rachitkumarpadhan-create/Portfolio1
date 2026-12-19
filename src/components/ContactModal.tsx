import { useEffect, useState, type FormEvent } from 'react';
import { Send, X } from 'lucide-react';
import { PROFILE } from '../data/rachitData';

export interface ContactPreset {
  topic?: string;
  projectReference?: string;
}

interface ContactModalProps {
  isOpen: boolean;
  preset: ContactPreset | null;
  onClose: () => void;
}

export function ContactModal({ isOpen, preset, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    if (preset?.projectReference) {
      setMessage(
        `Hi Rachit, I'd love to discuss your work on ${preset.projectReference}.`,
      );
    }
  }, [isOpen, preset]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!trimmedMessage) {
      setError('Please enter a message.');
      return;
    }

    setError(null);

    const subject = `Message from ${trimmedName}`;
    const body = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.click();

    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Send a Message"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-[32px] border border-[#D7E2EA]/25 bg-[#0E0F13] p-6 text-[#D7E2EA] shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close message popup"
          className="absolute right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/20 bg-[#0C0C0C] text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
        >
          <X className="h-5 w-5" />
        </button>

        <form onSubmit={handleSubmit} noValidate>
          <h3 className="hero-heading section-heading-font text-3xl font-bold sm:text-4xl">
            Send a Message
          </h3>

          <div className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="connect-name"
                className="block text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/70"
              >
                Name
              </label>
              <input
                id="connect-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-2 w-full rounded-xl border border-[#D7E2EA]/20 bg-[#14161B] px-3.5 py-2.5 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35"
              />
            </div>

            <div>
              <label
                htmlFor="connect-email"
                className="block text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/70"
              >
                Email Address
              </label>
              <input
                id="connect-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-2 w-full rounded-xl border border-[#D7E2EA]/20 bg-[#14161B] px-3.5 py-2.5 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35"
              />
            </div>

            <div>
              <label
                htmlFor="connect-message"
                className="block text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/70"
              >
                Message
              </label>
              <textarea
                id="connect-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                className="mt-2 w-full resize-none rounded-xl border border-[#D7E2EA]/20 bg-[#14161B] px-3.5 py-2.5 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35"
              />
            </div>
          </div>

          {error ? (
            <p role="alert" className="mt-3 text-xs font-medium text-amber-300">
              {error}
            </p>
          ) : null}

          <div className="mt-6">
            <button
              type="submit"
              className="contact-pill-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-8 py-3.5 text-xs font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.01] sm:text-sm"
            >
              <span>Send</span>
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
