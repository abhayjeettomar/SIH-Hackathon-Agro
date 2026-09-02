/**
 * Agronomy Simulation Engine
 * 
 * Simulates data from Geopandas, Rasterio, IMDLib, and SoilGrids APIs.
 * Generates deterministic, realistic agronomy data based on the District string.
 */

// Simple deterministic string hash
const hashString = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; 
  }
  return Math.abs(hash);
};

export const fetchAgronomyData = (state, district) => {
  const hash = hashString(district + state);
  
  // Soil texture simulation (sum to 100%)
  const sand = 20 + (hash % 40); // 20-60%
  const clay = 10 + ((hash >> 1) % 40); // 10-50%
  const silt = 100 - sand - clay;

  // Derive Soil Type based on texture
  let soilType = 'Loamy';
  if (clay > 40) soilType = 'Clay';
  else if (sand > 50) soilType = 'Sandy';
  else if (silt > 40) soilType = 'Silty';
  else if (clay > 25 && sand > 20) soilType = 'Clay Loam';

  // pH level (4.5 to 8.5)
  const ph = (4.5 + ((hash % 40) / 10)).toFixed(1);

  // Organic Carbon (0.1% to 1.5%)
  const oc = (0.1 + ((hash % 15) / 10)).toFixed(2);

  // NPK (mg/kg)
  const nitrogen = 20 + (hash % 80); // 20-100
  const phosphorus = 10 + ((hash >> 2) % 70); // 10-80
  const potassium = 50 + ((hash >> 3) % 200); // 50-250

  // Rainfall (mm) - heavily influenced by state
  let rainfallBase = 800;
  if (['Kerala', 'Goa', 'Assam', 'Meghalaya'].includes(state)) rainfallBase = 2000;
  else if (['Rajasthan', 'Gujarat'].includes(state)) rainfallBase = 300;
  
  const rainfall = rainfallBase + (hash % 400);

  // Temperature
  const temp = 22 + (hash % 15);

  return {
    soilType,
    texture: { sand, clay, silt },
    chemistry: { ph, oc },
    npk: { n: nitrogen, p: phosphorus, k: potassium },
    climate: { rainfall, temp },
    source: 'Mocked (SoilGrids + IMDLib simulation)'
  };
};
