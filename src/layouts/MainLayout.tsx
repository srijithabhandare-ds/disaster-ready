import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'motion/react';
import {
  IconAccessible,
  IconMenu2,
  IconPhoneCall,
  IconPresentation,
  IconShieldCheck,
  IconX,
} from '@tabler/icons-react';
import { useCalmMode } from '../hooks/useCalmMode';
import { useJudgeDemo } from '../hooks/useJudgeDemo';
import { cn } from '../utils/cn';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/emergency-help', label: 'Emergency Help' },
  { to: '/simulations', label: 'Simulations' },
  { to: '/safety-library', label: 'Safety Library' },
  { to: '/regional-safety', label: 'Regional Safety' },
  { to: '/about', label: 'About' },
];

export function MainLayout() {
  const { isCalmMode, toggleCalmMode } = useCalmMode();
  const { openDemoIntro } = useJudgeDemo();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleNativeScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    if (isCalmMode) {
      lenisRef.current = null;
      handleNativeScroll();
      window.addEventListener('scroll', handleNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleNativeScroll);
    }

    try {
      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', (e: { scroll: number }) => {
        ScrollTrigger.update();
        setIsScrolled(e.scroll > 8);
      });

      const onTick = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(onTick);
        lenis.destroy();
        lenisRef.current = null;
      };
    } catch {
      handleNativeScroll();
      window.addEventListener('scroll', handleNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleNativeScroll);
    }
  }, [isCalmMode]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#101B2D]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Top Operational Utility Ribbon (non-sticky so mobile sticky height stays strictly <= 64px) */}
      <div className="bg-[#101B2D] text-[#E2E8F0] border-b border-[#1E293B] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[#CBD5E1]">
            India Emergency Preparedness &amp; Decision Training · Unified Emergency Helpline:{' '}
            <a
              href="tel:112"
              className="font-mono font-semibold text-white underline underline-offset-2 hover:text-[#F59E0B] transition-colors"
            >
              112
            </a>
          </p>
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={openDemoIntro}
              data-testid="launch-judge-demo-top"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FCD34D] hover:text-white cursor-pointer whitespace-nowrap transition-colors"
            >
              <IconPresentation className="w-3.5 h-3.5" stroke={1.9} />
              <span>Guided Tour</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary Sticky Header (Clean 3-Zone Navigation Bar) */}
      <header
        className={cn(
          'sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b transition-all duration-200',
          isScrolled
            ? 'border-[#CBD5E1] shadow-[0_6px_20px_-8px_rgba(16,27,45,0.14)]'
            : 'border-[#E2E8F0]'
        )}
      >
        <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-5 lg:gap-8">
          {/* Zone 1: Brand Emblem & Wordmark */}
          <Link
            to="/"
            aria-label="DISASTER READY — Go to Home page"
            title="Return to Home page"
            className="inline-flex items-center gap-2 sm:gap-2.5 font-display text-sm sm:text-lg font-bold tracking-tight text-[#101B2D] whitespace-nowrap shrink-0 rounded-lg px-1 py-1 hover:opacity-90 transition-opacity"
          >
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#101B2D] text-white flex items-center justify-center shrink-0">
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 sm:w-4.5 sm:h-4.5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 3L4.5 6.2V11.6C4.5 16.35 7.7 20.68 12 22C16.3 20.68 19.5 16.35 19.5 11.6V6.2L12 3Z"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="12" r="2.2" fill="#E5484D" />
              </svg>
            </span>
            <span>DISASTER READY</span>
          </Link>

          {/* Zone 2: Horizontal Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-2 xl:gap-3 text-sm font-medium text-[#475569]"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative px-3 py-2 rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150',
                    isActive
                      ? 'bg-[#F5F7FA] text-[#101B2D] font-semibold'
                      : 'hover:text-[#101B2D] hover:bg-[#F5F7FA]/70'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      isCalmMode ? (
                        <span className="absolute inset-x-2 -bottom-[1px] h-0.5 bg-[#101B2D] rounded-full" />
                      ) : (
                        <motion.span
                          layoutId="nav-active-indicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-x-2 -bottom-[1px] h-0.5 bg-[#101B2D] rounded-full"
                        />
                      )
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Emergency Action + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href="tel:112"
              aria-label="Call India Unified Emergency Number 112"
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-lg bg-[#E5484D] px-2.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#C9373C] active:scale-[0.985] transition-all whitespace-nowrap shrink-0 shadow-xs min-h-[38px]"
            >
              <IconPhoneCall className="w-3.5 h-3.5 sm:w-4 sm:h-4" stroke={2} />
              <span>Emergency 112</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              data-testid="mobile-menu-toggle"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#CBD5E1] text-[#101B2D] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <IconX className="w-5 h-5" /> : <IconMenu2 className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={isCalmMode ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={isCalmMode ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="lg:hidden bg-white border-b border-[#E2E8F0] px-4 py-4 shadow-lg"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between transition-colors',
                        isActive
                          ? 'bg-[#101B2D] text-white font-semibold'
                          : 'text-[#334155] hover:bg-[#F5F7FA]'
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="text-[11px] font-mono uppercase tracking-wider text-[#CBD5E1]">
                            Current
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-3 pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openDemoIntro();
                  }}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#CBD5E1] bg-[#F5F7FA] text-xs font-semibold text-[#101B2D] cursor-pointer"
                >
                  <IconPresentation className="w-4 h-4 text-[#F59E0B]" />
                  <span>Judge Walkthrough</span>
                </button>
                <button
                  type="button"
                  onClick={toggleCalmMode}
                  aria-pressed={isCalmMode}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#CBD5E1] text-xs font-medium text-[#101B2D] cursor-pointer"
                >
                  <IconAccessible className="w-4 h-4" />
                  <span>Calm Mode: {isCalmMode ? 'On' : 'Off'}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content" className="flex-1">
        <motion.div
          key={pathname}
          initial={isCalmMode ? false : { opacity: 0.96, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: isCalmMode ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>

      <footer className="bg-[#101B2D] text-[#CBD5E1] border-t border-[#1E293B] mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1E293B]">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5 text-white font-display text-lg font-bold tracking-tight">
                <IconShieldCheck className="w-5 h-5 text-[#16A34A]" stroke={2} />
                <span>DISASTER READY</span>
              </div>
              <p className="mt-3 text-sm text-[#94A3B8] max-w-md leading-relaxed">
                Know the Danger. Make the Decision. Be Prepared. An interactive emergency
                preparedness and decision-training platform tailored for Indian communities.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={toggleCalmMode}
                  aria-pressed={isCalmMode}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#273752] bg-[#17243A] text-white hover:bg-[#1F304D] cursor-pointer transition-colors"
                >
                  <IconAccessible className="w-4 h-4" />
                  <span>Calm Mode: {isCalmMode ? 'Enabled' : 'Disabled'}</span>
                </button>
                <button
                  type="button"
                  onClick={openDemoIntro}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#273752] bg-[#17243A] text-[#FCD34D] hover:bg-[#1F304D] cursor-pointer transition-colors"
                >
                  <IconPresentation className="w-4 h-4" />
                  <span>Judge Demo Tour</span>
                </button>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3.5">
                Platform Areas
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[#CBD5E1] hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3.5">
                Verified Indian Helplines
              </h3>
              <dl className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between border-b border-[#1E293B] pb-2">
                  <dt className="text-[#94A3B8]">Unified Emergency (ERSS)</dt>
                  <dd>
                    <a href="tel:112" className="font-mono font-semibold text-white hover:text-[#F59E0B]">
                      112
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between border-b border-[#1E293B] pb-2">
                  <dt className="text-[#94A3B8]">Fire Service / Ambulance</dt>
                  <dd className="font-mono text-white">
                    <a href="tel:101" className="hover:text-[#F59E0B]">101</a> /{' '}
                    <a href="tel:108" className="hover:text-[#F59E0B]">108</a>
                  </dd>
                </div>
                <div className="flex items-center justify-between border-b border-[#1E293B] pb-2">
                  <dt className="text-[#94A3B8]">NDMA Disaster Control</dt>
                  <dd>
                    <a href="tel:1078" className="font-mono text-white hover:text-[#F59E0B]">
                      1078
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#94A3B8]">LPG Leak / Rail Helpline</dt>
                  <dd className="font-mono text-white">
                    <a href="tel:1906" className="hover:text-[#F59E0B]">1906</a> /{' '}
                    <a href="tel:139" className="hover:text-[#F59E0B]">139</a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
            <p>
              Educational guidance aligned with public materials from NDMA, NIDM, NDRF, IMD, CWC,
              INCOIS, and MoHFW.
            </p>
            <p>
              This platform does not dispatch emergency responders and is not a substitute for
              professional medical or rescue services.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
