// Each experiment can be retained or rolled back independently here.
window.designFeatures = {
  assembly: true,
  story: true,
  blueprint: true,
  process: true
};
{
  const params = new URLSearchParams(location.search);
  for (const name of Object.keys(window.designFeatures)) {
    if (params.has(name)) window.designFeatures[name] = params.get(name) !== '0';
    document.documentElement.dataset[`feature${name[0].toUpperCase()}${name.slice(1)}`] = String(window.designFeatures[name]);
  }
}
