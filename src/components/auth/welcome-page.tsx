'use client';

import { useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Loader2, Heart, Sparkles, Truck, MessageCircle, Check, Palette, Package, Wallet, ArrowRight } from 'lucide-react';

interface Props {
  next: string;
  error?: string;
}

export function WelcomePage({ next, error }: Props) {
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  async function handleSignIn() {
    setLoading(true);
    setLocalError(null);
    try {
      const supabase = createClient();
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const redirectTo = `${origin}/auth/callback?next=${encodeURIComponent(next)}`;
      const { error: signInError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo },
      });
      if (signInError) throw signInError;
    } catch (e) {
      setLocalError(e instanceof Error ? e.message : 'Sign in failed');
      setLoading(false);
    }
  }

  const displayError = localError ?? (error ? 'Sign in failed. Please try again.' : null);

  return (
    <div className="min-h-screen bg-background">

      {/* ── HEADER ───────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/sign-in" className="text-xl font-extrabold tracking-tight">
            BRANSION
          </Link>
          <button
            onClick={handleSignIn}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B0B0F] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-50 dark:bg-white dark:text-[#0B0B0F]"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <GoogleIcon />}
            Sign in
          </button>
        </div>
      </header>

      {/* ── HERO (always obsidian) ───────────────────────────── */}
      <section className="bg-[#0B0B0F] text-white">
        <div className="container mx-auto px-4 py-20 md:py-28 text-center">
          <span className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-[11px] uppercase tracking-widest text-gray-300 mb-8">
            🇳🇬 Nigeria's First Zero-Inventory Fashion Platform
          </span>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] max-w-4xl mx-auto">
            Start your fashion brand for{' '}
            <span className="bg-gradient-to-r from-emerald-300 to-emerald-500 bg-clip-text text-transparent">
              ₦5,000
            </span>
            .
            <br />
            One time. Zero stress.
          </h1>

          <p className="mt-6 text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Design it. Name it. Price it. Bransion prints, packages, and delivers
            across Nigeria. <strong className="text-white">You keep 70% of every sale.</strong>
          </p>

          <div className="mt-10 flex flex-col items-center gap-4">
            <button
              onClick={handleSignIn}
              disabled={loading}
              className="inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 text-base font-semibold text-[#0B0B0F] shadow-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <GoogleIcon size={20} />}
              Continue with Google
            </button>
            <p className="text-xs text-gray-500">
              30 seconds · Free to sign up · Pay only when you're ready
            </p>
            {displayError && (
              <p className="text-sm text-red-400">{displayError}</p>
            )}
          </div>
        </div>
      </section>

      {/* ── WHAT IS BRANSION ─────────────────────────────────── */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
            What is Bransion?
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Three simple truths.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="rounded-xl border bg-card p-8 shadow-sm">
            <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center mb-5">
              <Heart className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-lg mb-2">You bring the emotion.</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A feeling. A name. A vibe. That's all you need. You don't need to know how to design or how to print.
            </p>
          </div>

          <div className="rounded-xl border bg-card p-8 shadow-sm">
            <div className="h-12 w-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-5">
              <Sparkles className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-lg mb-2">We make it real.</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We turn your emotion into a real fashion brand — logos, designs, prints, all of it. Handled.
            </p>
          </div>

          <div className="rounded-xl border bg-card p-8 shadow-sm">
            <div className="h-12 w-12 rounded-full bg-amber-500/10 flex items-center justify-center mb-5">
              <Truck className="h-6 w-6 text-amber-600" />
            </div>
            <h3 className="font-semibold text-lg mb-2">You sell, we ship.</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              You set the price. Buyers pay. We print, package, and deliver across Nigeria. Zero stress.
            </p>
          </div>
        </div>
      </section>

      {/* ── WHY YOU NEED THIS (psychological) ────────────────── */}
      <section className="bg-muted/40 dark:bg-muted/20 border-y">
        <div className="container mx-auto px-4 py-20 max-w-3xl">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
              Why you need this
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Everything you <span className="text-destructive">don't</span> need.
            </h2>
          </div>

          <ul className="space-y-4">
            {[
              "You don't need millions of naira to start a brand.",
              "You don't need a factory, inventory, or staff.",
              "You don't need design skills — we create logos and custom styles for you.",
              "You don't need to print, package, or deliver anything.",
              "You don't need experience, an office, or a team.",
              "You don't need to pay monthly — it's a one-time payment.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 rounded-lg bg-background border p-4">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-destructive/10 flex items-center justify-center text-destructive text-xs font-bold mt-0.5">
                  ✕
                </span>
                <span className="text-sm md:text-base leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-xl bg-[#0B0B0F] text-white p-6 md:p-8 text-center shadow-lg">
            <p className="text-base md:text-lg leading-relaxed">
              <strong className="text-emerald-400">What you do need:</strong> an emotion,
              ₦5,000, and 30 minutes.
            </p>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
            How it works
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Six steps. That's it.
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {[
            { icon: GoogleIcon, title: 'Sign up with Google', desc: 'One click. 30 seconds. That\'s your account.' },
            { icon: Wallet, title: 'Buy your one-time account — ₦5,000', desc: 'Pay once. Use it forever. No monthly subscription.' },
            { icon: Palette, title: 'Create your brand', desc: 'Name, logo, description. Or DM us and we\'ll design it for you.' },
            { icon: Package, title: 'Add your products', desc: 'Pick a garment, pick a design style, set your own price.' },
            { icon: ArrowRight, title: 'Go live', desc: 'We review and publish. Buyers start buying. Instantly visible on our store.' },
            { icon: Check, title: 'Get paid', desc: '70% of every markup hits your wallet. Withdraw any time.' },
          ].map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="flex items-start gap-4 rounded-xl border bg-card p-5">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-[#0B0B0F] text-white dark:bg-white dark:text-[#0B0B0F] flex items-center justify-center font-bold text-sm">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon />
                    <h3 className="font-semibold text-base">{step.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── CUSTOM DESIGN ────────────────────────────────────── */}
      <section className="bg-[#0B0B0F] text-white">
        <div className="container mx-auto px-4 py-20 max-w-3xl text-center">
          <div className="inline-flex h-14 w-14 rounded-full bg-white/10 items-center justify-center mb-6">
            <MessageCircle className="h-7 w-7 text-emerald-400" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            No design style you like?
          </h2>
          <p className="text-base md:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
            DM us on WhatsApp. Tell us your vision. We create the design style,
            upload it, and make it available for you to use. Just like that.
          </p>
          <p className="mt-4 text-sm text-gray-500">
            No design talent? No problem. That's our job.
          </p>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────────── */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto rounded-2xl border-2 border-[#0B0B0F] dark:border-white bg-card p-8 md:p-12 text-center shadow-lg">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
            One-time payment
          </p>
          <div className="text-6xl md:text-7xl font-extrabold tracking-tight mb-2">
            ₦5,000
          </div>
          <p className="text-base text-muted-foreground mb-8">
            Pay once. Own your account forever.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left mb-8">
            {[
              'Your own brand storefront',
              'Unlimited buyers can shop',
              'We print, package, and deliver',
              '70% of every sale goes to you',
              'Free custom logo design',
              'Free custom design styles',
              'Automatic Paystack payments',
              'Withdraw to your bank anytime',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <p className="text-xs text-muted-foreground mb-6">
            Small monthly maintenance fee (₦1,000–₦3,000 depending on tier) is
            auto-deducted from your wallet — only after you start selling. No
            sales = no charge.
          </p>

          <button
            onClick={handleSignIn}
            disabled={loading}
            className="inline-flex items-center gap-3 rounded-xl bg-[#0B0B0F] px-8 py-4 text-base font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-50 dark:bg-white dark:text-[#0B0B0F]"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <GoogleIcon size={20} />}
            Start your brand now
          </button>
        </div>
      </section>

      {/* ── FINAL CTA + FOOTER ───────────────────────────────── */}
      <section className="bg-muted/40 dark:bg-muted/20 border-t">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">
            Your brand is one Google click away.
          </h2>
          <p className="text-sm text-muted-foreground mb-8">
            30 seconds to sign up. ₦5,000 to launch. Zero stress from there.
          </p>
          <button
            onClick={handleSignIn}
            disabled={loading}
            className="inline-flex items-center gap-3 rounded-xl bg-[#0B0B0F] px-8 py-4 text-base font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-50 dark:bg-white dark:text-[#0B0B0F]"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <GoogleIcon size={20} />}
            Continue with Google
          </button>
        </div>
      </section>

      <footer className="border-t bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} Bransion · Lagos, Nigeria</p>
            <div className="flex items-center gap-4">
              <Link href="/about" className="hover:text-foreground">About</Link>
              <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
              <Link href="/terms" className="hover:text-foreground">Terms</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function GoogleIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#EA4335" d="M12 5.04c1.71 0 3.24.59 4.44 1.74l3.31-3.31C17.74 1.68 15.1.75 12 .75 7.31.75 3.28 3.44 1.28 7.35l3.86 2.99C6.09 7.05 8.82 5.04 12 5.04z" />
      <path fill="#4285F4" d="M23.25 12.27c0-.79-.07-1.55-.2-2.27H12v4.51h6.3c-.27 1.45-1.09 2.68-2.32 3.51l3.58 2.77c2.09-1.93 3.69-4.77 3.69-8.52z" />
      <path fill="#FBBC05" d="M5.14 14.66c-.24-.71-.38-1.47-.38-2.26s.14-1.55.38-2.26L1.28 7.35C.46 9.01 0 10.86 0 12.75s.46 3.74 1.28 5.4l3.86-3.49z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.92l-3.58-2.77c-1 .67-2.28 1.07-4.36 1.07-3.18 0-5.91-2.01-6.86-5.32l-3.86 2.99C3.28 20.56 7.31 24 12 24z" />
    </svg>
  );
}