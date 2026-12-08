import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  IconAlertTriangle,
  IconArrowLeft,
  IconCheck,
  IconInfoCircle,
  IconPhoneCall,
  IconX,
} from '@tabler/icons-react';
import { ScenarioIcon } from '../../components/common/ScenarioIcon';
import { SurfaceCard } from '../../components/ui/Primitives';
import { getCategoryMeta, getGuideBySlug } from '../../data/emergencyGuides';

export function EmergencyGuidePage() {
  const { slug } = useParams<{ slug: string }>();
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <SurfaceCard className="p-8 text-center">
          <h1 className="font-display text-2xl font-bold text-[#101B2D]">
            Emergency guide not found
          </h1>
          <p className="mt-2 text-sm text-[#475569]">
            Please return to the Emergency Help Centre to search all 46 verified guides.
          </p>
          <Link
            to="/emergency-help"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#101B2D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#17243A]"
          >
            <IconArrowLeft className="w-4 h-4" />
            <span>Back to Emergency Help</span>
          </Link>
        </SurfaceCard>
      </div>
    );
  }

  const category = getCategoryMeta(guide.category);
  const sharedGuide = guide.sharedProtocolSlug
    ? getGuideBySlug(guide.sharedProtocolSlug)
    : undefined;
  const relatedGuides = guide.relatedSlugs
    .map((s) => getGuideBySlug(s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-6 flex flex-col gap-1.5">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#475569]">
          <Link to="/" className="hover:text-[#101B2D] hover:underline">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/emergency-help" className="hover:text-[#101B2D] hover:underline">
            Emergency Help
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#101B2D] truncate max-w-[220px] sm:max-w-md">
            {guide.title}
          </span>
        </nav>
        <Link
          to="/emergency-help"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#101B2D] transition-colors w-fit"
        >
          <IconArrowLeft className="w-4 h-4" />
          <span>Back to Emergency Help Centre</span>
        </Link>
      </div>

      {/* Header & Urgent Call 112 */}
      <SurfaceCard className="p-6 sm:p-8 bg-white shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#475569] mb-2">
              <div className="w-7 h-7 rounded-md bg-[#F5F7FA] border border-[#E2E8F0] flex items-center justify-center text-[#101B2D]">
                <ScenarioIcon iconKey={guide.iconKey} className="w-4 h-4" />
              </div>
              <span>
                Guide #{String(guide.id).padStart(2, '0')} · {category.code}: {category.title}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#101B2D] text-balance">
              {guide.title}
            </h1>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              {guide.shortDescription}
            </p>
          </div>

          <a
            href="tel:112"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#E5484D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#C9373C] transition-colors shrink-0 whitespace-nowrap shadow-xs"
          >
            <IconPhoneCall className="w-4 h-4" />
            <span>Call 112</span>
          </a>
        </div>

        {/* Quick Section Jump Bar */}
        <nav
          aria-label="Guide sections"
          className="mt-6 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2 text-xs"
        >
          <span className="font-semibold text-[#475569] mr-1">Jump to:</span>
          <a
            href="#section-during"
            className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] text-[#7F1D1D] font-semibold hover:border-[#E5484D] transition-colors"
          >
            During (Do &amp; Do Not)
          </a>
          <a
            href="#section-contact"
            className="min-h-[34px] inline-flex items-center px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#F5F7FA] text-[#101B2D] font-semibold hover:border-[#101B2D] transition-colors"
          >
            When to Call 112
          </a>
          <a
            href="#section-after"
            className="min-h-[34px] inline-flex items-center px-3 py-1.5 rounded-lg border border-[#BAE6FD] bg-[#F0F9FF] text-[#075985] font-semibold hover:border-[#0284C7] transition-colors"
          >
            After
          </a>
          <a
            href="#section-before"
            className="min-h-[34px] inline-flex items-center px-3 py-1.5 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] text-[#14532D] font-semibold hover:border-[#16A34A] transition-colors"
          >
            Before (Prepare)
          </a>
        </nav>

        {guide.sharedGuidanceNote && sharedGuide && (
          <div className="mt-6 p-4 rounded-xl bg-[#F5F7FA] border border-[#CBD5E1] flex items-start gap-3 text-sm text-[#334155]">
            <IconInfoCircle className="w-5 h-5 text-[#101B2D] shrink-0 mt-0.5" />
            <div>
              <p>{guide.sharedGuidanceNote}</p>
              <Link
                to={`/emergency-help/${sharedGuide.slug}`}
                className="inline-block mt-1 font-semibold text-[#101B2D] underline underline-offset-4 hover:text-[#E5484D]"
              >
                View linked guide: {sharedGuide.title} →
              </Link>
            </div>
          </div>
        )}

        {guide.expertReviewNote && (
          <div className="mt-4 p-4 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-3 text-sm text-[#78350F]">
            <IconAlertTriangle className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
            <p>
              <strong>Clinical / Expert Advisory Note:</strong> {guide.expertReviewNote}
            </p>
          </div>
        )}
      </SurfaceCard>

      {/* 1. What is happening & 2. How to recognise */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SurfaceCard className="p-6">
          <h2 className="font-display text-lg font-bold text-[#101B2D]">
            1. What is happening?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed">
            {guide.whatIsHappening}
          </p>
        </SurfaceCard>

        <SurfaceCard className="p-6">
          <h2 className="font-display text-lg font-bold text-[#101B2D]">
            2. How to recognise the danger
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#334155] list-disc pl-5">
            {guide.howToRecognise.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </SurfaceCard>
      </div>

      {/* BEFORE / DURING / AFTER Structured Guidance */}
      <div className="mt-8 space-y-6">
        {/* DURING: What to do immediately + What NOT to do + Helping someone else */}
        <SurfaceCard
          id="section-during"
          className="p-6 sm:p-8 border-t-4 border-t-[#E5484D] scroll-mt-24"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E5484D]">
                Phase 2 · During the Emergency
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#101B2D]">
                Immediate response &amp; critical prohibitions
              </h2>
            </div>
            <span className="px-2.5 py-1 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-[11px] font-mono font-bold uppercase text-[#991B1B]">
              Act Now
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0]">
              <h3 className="flex items-center justify-between gap-2 font-display text-base font-bold text-[#14532D]">
                <span className="inline-flex items-center gap-2">
                  <IconCheck className="w-5 h-5 text-[#16A34A]" />
                  <span>3. What to do immediately</span>
                </span>
                <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-[#16A34A] text-white">
                  DO
                </span>
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#14532D]">
                {guide.during.whatToDoImmediately.map((item, idx) => (
                  <li key={idx} className="leading-relaxed flex items-start gap-2">
                    <span className="font-mono text-xs mt-0.5 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-[#FEF2F2] border border-[#FECACA]">
              <h3 className="flex items-center justify-between gap-2 font-display text-base font-bold text-[#7F1D1D]">
                <span className="inline-flex items-center gap-2">
                  <IconX className="w-5 h-5 text-[#E5484D]" />
                  <span>4. What NOT to do</span>
                </span>
                <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-[#E5484D] text-white">
                  DO NOT
                </span>
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#7F1D1D]">
                {guide.during.whatNotToDo.map((item, idx) => (
                  <li key={idx} className="leading-relaxed flex items-start gap-2">
                    <span className="font-mono text-xs mt-0.5 font-bold">✕</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 p-5 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0]">
            <h3 className="font-display text-base font-bold text-[#101B2D]">
              5. What to do if somebody needs help
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm text-[#334155] list-disc pl-5">
              {guide.during.helpingSomeoneElse.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </SurfaceCard>

        {/* 6. When to contact emergency services */}
        <SurfaceCard
          id="section-contact"
          variant="emergency"
          className="p-6 sm:p-8 scroll-mt-24"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-xl font-bold text-[#101B2D]">
                6. When to contact emergency services (112)
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#334155] leading-relaxed">
                {guide.whenToContactEmergency}
              </p>
              <p className="mt-3 text-xs text-[#475569] font-medium">
                Relevant helplines: {guide.recommendedHelplines.join(' · ')}
              </p>
            </div>
            <a
              href="tel:112"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#E5484D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#C9373C] shrink-0 whitespace-nowrap shadow-xs"
            >
              <IconPhoneCall className="w-4 h-4" />
              <span>Dial 112</span>
            </a>
          </div>
        </SurfaceCard>

        {/* AFTER & BEFORE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SurfaceCard
            id="section-after"
            className="p-6 border-t-4 border-t-[#0284C7] scroll-mt-24"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
              Phase 3 · After the Emergency
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-[#101B2D]">
              7. What to do afterwards
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#334155] list-disc pl-5">
              {guide.after.whatToDoAfter.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </SurfaceCard>

          <SurfaceCard
            id="section-before"
            className="p-6 border-t-4 border-t-[#16A34A] scroll-mt-24"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
              Phase 1 · Before an Emergency
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-[#101B2D]">
              8. Preparedness tips
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#334155] list-disc pl-5">
              {guide.before.preparednessTips.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </SurfaceCard>
        </div>

        {/* 9. Official References & Related Scenarios */}
        <SurfaceCard className="p-6 sm:p-8">
          <h2 className="font-display text-lg font-bold text-[#101B2D]">
            9. Verified official references
          </h2>
          <p className="mt-2 text-sm text-[#475569]">
            {guide.officialReferences.join(' · ')}
          </p>
          <p className="mt-2 text-xs text-[#64748B]">
            This reference guide supports public preparedness and is not a substitute for on-site
            emergency responders or qualified medical care.
          </p>

          {relatedGuides.length > 0 && (
            <div className="mt-6 pt-6 border-t border-[#E2E8F0]">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-3">
                Related Emergency Scenarios
              </h3>
              <div className="flex flex-wrap gap-3">
                {relatedGuides.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/emergency-help/${rel.slug}`}
                    className="card-interactive px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-[#F5F7FA] text-sm font-medium text-[#101B2D] hover:border-[#101B2D]"
                  >
                    {rel.title} →
                  </Link>
                ))}
              </div>
            </div>
          )}
        </SurfaceCard>
      </div>
    </div>
  );
}
