(function attachItemIndexability(root, factory) {
  const policy = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = policy;
  if (root) root.WANTED_ITEM_INDEXABILITY = policy;
})(typeof window !== 'undefined' ? window : globalThis, function createItemIndexability() {
  const minimumDescriptionLength = 120;
  const placeholderValue = /^(\?|\? - \?|unknown|nowhere|tbd|coming soon)$/i;

  function isUsefulValue(value) {
    if (!['string', 'number'].includes(typeof value)) return false;
    const text = String(value).trim();
    return text && !placeholderValue.test(text);
  }

  function isIndexableItemContent(item = {}) {
    const description = String(item.description ?? item.d ?? '').trim();
    if (description.length >= minimumDescriptionLength && !placeholderValue.test(description)) return true;

    const price = item.price;
    const facts = [
      item.category, item.missionType, item.obtaining, item.location, item.commonLocation,
      item.difficulty, item.team, item.rarity, item.gun, item.cooldown, item.contractPrice,
      price && typeof price === 'object' ? price.buy : null,
      price && typeof price === 'object' ? price.reBuy : null,
      price && typeof price === 'object' ? price.sell : null,
      price && typeof price !== 'object' ? price : null,
      item.priceMin, item.priceMax, item.rebuyPrice, item.ammoPrice, item.requirement,
      item.sellPrice, ...Object.values(item.stats || item.s || {}),
    ].filter(isUsefulValue).map(value => String(value).trim());

    return new Set(facts).size >= 3;
  }

  return { isIndexableItemContent };
});