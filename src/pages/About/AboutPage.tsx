import React from 'react';
import { Link } from 'react-router-dom';
import {
  IconArrowRight,
  IconPhoneCall,
  IconPresentation,
  IconShieldCheck,
} from '@tabler/icons-react';
import { ScrollReveal } from '../../components/common/MotionPrimitives';
import { Button, SectionHeader, SurfaceCard } from '../../components/ui/Primitives';
import { useJudgeDemo } from '../../hooks/useJudgeDemo';

export function AboutPage() {
  const { openDemoIntro } = useJudgeDemo();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <SectionHeader
        titleAs="h1"
        kicker="About DISASTER READY"
        title="Know the Danger. Make the Decision. Be Prepared."
        description="DISASTER READY is an India-focused emergency preparedness and interactive decision-training platform built for students, families, employees, travellers, and citizens."
      />

      <ScrollReveal>
        <SurfaceCard className="p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#101B2D]">
            Why decision training matters
          </h2>
          <p className="text-base text-[#334155] leading-relaxed">
            Emergencies are rarely lost only to physical hazards. Hesitation during the first moments,
            unverified forwards, panic-driven shortcuts, and blind obedience to reassuring but wrong
            announcements repeatedly turn survivable incidents into severe crises.
          </p>
          <p className="text-base text-[#334155] leading-relaxed">
            DISASTER READY pairs 46 plain-language, verified emergency action guides with five
            decision simulations where correctness is intentionally withheld until a detailed Final
            Incident Report reconstructs every choice, delay, and safer alternative.
          </p>
        </SurfaceCard>
      </ScrollReveal>

      <ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SurfaceCard className="card-interactive p-6">
            <h2 className="font-display text-lg font-bold text-[#101B2D]">
              Authoritative Indian References
            </h2>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              Safety procedures are compiled in alignment with published advisories from:
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#334155] list-disc pl-5">
              <li>National Disaster Management Authority (NDMA)</li>
              <li>National Institute of Disaster Management (NIDM)</li>
              <li>National Disaster Response Force (NDRF)</li>
              <li>India Meteorological Department (IMD) &amp; Central Water Commission (CWC)</li>
              <li>INCOIS Tsunami Early Warning Centre &amp; MoHFW / Indian Red Cross</li>
            </ul>
          </SurfaceCard>

          <SurfaceCard className="card-interactive p-6">
            <h2 className="font-display text-lg font-bold text-[#101B2D]">
              Privacy, Accessibility &amp; Offline-First Design
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#334155]">
              <li className="flex items-start gap-2">
                <IconShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                <span>
                  Runs completely in your browser—no login, no personal medical storage, and zero
                  external network dependencies.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <IconShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                <span>
                  Calm Mode respects OS reduced-motion preferences and freezes decorative animations
                  while keeping simulation timers active.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <IconShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                <span>
                  Clicking <span className="font-mono font-semibold">112</span> links opens your
                  device dialler; this platform never auto-dispatches emergency teams.
                </span>
              </li>
            </ul>
          </SurfaceCard>
        </div>
      </ScrollReveal>

      <SurfaceCard
        variant="dark"
        className="relative p-6 sm:p-8 border-[#23334D] overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="absolute inset-0 bg-architectural-grid-dark opacity-45 pointer-events-none" />
        <div className="relative z-10">
          <h2 className="font-display text-xl font-bold text-white">
            Ready to explore or present?
          </h2>
          <p className="mt-1 text-sm text-[#CBD5E1]">
            Browse all 46 emergency guides, test a 3-minute simulation, or start the guided tour.
          </p>
        </div>
        <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
          <Button variant="outline" onClick={openDemoIntro} className="bg-[#17243A] text-white border-[#334155] hover:bg-[#1F304D] hover:border-[#475569]">
            <IconPresentation className="w-4 h-4 text-[#F59E0B]" />
            <span>Judge Tour</span>
          </Button>
          <Link
            to="/emergency-help"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#101B2D] hover:bg-[#F5F7FA] active:scale-[0.985] transition-all"
          >
            <span>Emergency Help</span>
            <IconArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="tel:112"
            className="inline-flex items-center gap-2 rounded-lg bg-[#E5484D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#C9373C] active:scale-[0.985] transition-all"
          >
            <IconPhoneCall className="w-4 h-4" />
            <span>Call 112</span>
          </a>
        </div>
      </SurfaceCard>
    </div>
  );
}
