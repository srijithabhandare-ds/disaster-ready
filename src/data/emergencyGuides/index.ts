import { categoryAGuides } from './categoryA';
import { categoryBGuides } from './categoryB';
import { categoryCGuides } from './categoryC';
import { categoryDGuides } from './categoryD';
import { categoryEGuides } from './categoryE';
import type { EmergencyCategoryId, EmergencyCategoryMeta, EmergencyGuide } from './types';

export const EMERGENCY_CATEGORIES: EmergencyCategoryMeta[] = [
  {
    id: 'natural',
    code: 'Category A',
    title: 'Natural Disasters',
    subtitle: '13 Scenarios',
    description:
      'Floods, cyclones, earthquakes, landslides, heatwaves, lightning, cloudbursts, avalanches, tsunamis, drought, cold waves, coastal erosion, and severe winds.',
  },
  {
    id: 'industrial',
    code: 'Category B',
    title: 'Human-Made & Industrial Disasters',
    subtitle: '11 Scenarios',
    description:
      'Building fires, electrical shocks, LPG leaks, chemical spills, radiological alerts, structural collapse, dam releases, forest/rural fires, mine hazards, and oil spills.',
  },
  {
    id: 'transport',
    code: 'Category C',
    title: 'Transport & Public Emergencies',
    subtitle: '7 Scenarios',
    description:
      'Road crashes, railway emergencies, aircraft evacuations, boat capsizing, crowd crush, festival gatherings, and blast or suspicious-object threats.',
  },
  {
    id: 'biological',
    code: 'Category D',
    title: 'Biological & Public-Health Emergencies',
    subtitle: '4 Scenarios',
    description:
      'Epidemics and outbreaks, food poisoning, zoonotic animal disease alerts, and agricultural pest or locust surges.',
  },
  {
    id: 'medical',
    code: 'Category E',
    title: 'Medical & Personal Emergencies',
    subtitle: '11 Scenarios',
    description:
      'Heart attack, stroke, choking, severe bleeding, burns, seizures, snakebites, animal bites, drowning, poisoning, and electric shocks.',
  },
];

export const ALL_EMERGENCY_GUIDES: EmergencyGuide[] = [
  ...categoryAGuides,
  ...categoryBGuides,
  ...categoryCGuides,
  ...categoryDGuides,
  ...categoryEGuides,
];

export function getGuideBySlug(slug: string | undefined): EmergencyGuide | undefined {
  if (!slug) return undefined;
  return ALL_EMERGENCY_GUIDES.find((g) => g.slug === slug);
}

export function getCategoryMeta(id: EmergencyCategoryId): EmergencyCategoryMeta {
  return (
    EMERGENCY_CATEGORIES.find((c) => c.id === id) ?? EMERGENCY_CATEGORIES[0]
  );
}

export function searchEmergencyGuides(
  query: string,
  categoryFilter: EmergencyCategoryId | 'all' = 'all'
): EmergencyGuide[] {
  const normalized = query.trim().toLowerCase();
  return ALL_EMERGENCY_GUIDES.filter((guide) => {
    if (categoryFilter !== 'all' && guide.category !== categoryFilter) {
      return false;
    }
    if (!normalized) return true;
    return (
      guide.title.toLowerCase().includes(normalized) ||
      guide.shortDescription.toLowerCase().includes(normalized) ||
      guide.keywords.some((kw) => kw.toLowerCase().includes(normalized)) ||
      String(guide.id) === normalized
    );
  });
}

export const QUICK_SEARCH_SUGGESTIONS = [
  'Earthquake',
  'Building fire',
  'LPG leak',
  'Snakebite',
  'Flood',
  'Heart attack',
  'Stroke',
  'Crowd crush',
  'Choking',
  'Cyclone',
];
