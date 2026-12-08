import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_EMERGENCY_GUIDES,
  EMERGENCY_CATEGORIES,
  getGuideBySlug,
  searchEmergencyGuides,
} from './index';

test('all 46 emergency scenarios are present with unique IDs and slugs', () => {
  assert.equal(ALL_EMERGENCY_GUIDES.length, 46);
  const ids = new Set(ALL_EMERGENCY_GUIDES.map((g) => g.id));
  const slugs = new Set(ALL_EMERGENCY_GUIDES.map((g) => g.slug));
  assert.equal(ids.size, 46);
  assert.equal(slugs.size, 46);
  assert.equal(EMERGENCY_CATEGORIES.length, 5);
});

test('shared protocol links resolve to valid scenarios', () => {
  const drowning = getGuideBySlug('drowning');
  const boat = getGuideBySlug('boat-capsizing-drowning');
  assert.ok(drowning && boat);
  assert.equal(drowning.sharedProtocolSlug, boat.slug);

  const shock = getGuideBySlug('serious-electric-shocks');
  const elecFire = getGuideBySlug('electrical-fires-shocks');
  assert.ok(shock && elecFire);
  assert.equal(shock.sharedProtocolSlug, elecFire.slug);
});

test('searchEmergencyGuides filters accurately by text and category', () => {
  const lpgResults = searchEmergencyGuides('1906');
  assert.equal(lpgResults.length, 1);
  assert.equal(lpgResults[0]?.slug, 'lpg-gas-leaks');

  const medicalResults = searchEmergencyGuides('', 'medical');
  assert.equal(medicalResults.length, 11);
});
