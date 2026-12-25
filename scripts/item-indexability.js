const FILTER_DUPLICATE_MISSION_DESCRIPTIONS = true;

function getDuplicateMissionDescriptionIds(missions) {
  if (!FILTER_DUPLICATE_MISSION_DESCRIPTIONS) return new Set();

  const seenDescriptions = new Set();
  const duplicateIds = new Set();

  for (const [id, mission] of Object.entries(missions || {})) {
    const description = String(mission.d || '').trim().replace(/\s+/g, ' ').toLowerCase();
    if (description.length < 60 || /^(unknown|\?|tbd|coming soon)$/i.test(description)) continue;

    if (seenDescriptions.has(description)) {
      duplicateIds.add(id);
    } else {
      seenDescriptions.add(description);
    }
  }

  return duplicateIds;
}

module.exports = { getDuplicateMissionDescriptionIds };