import { Asset, INITIAL_ASSETS, delay } from './mockData';

const STORAGE_KEY = 'sut-assets';

export const assetService = {
  getAssets: async (): Promise<Asset[]> => {
    await delay(500);
    if (typeof window === 'undefined') return INITIAL_ASSETS;
    
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ASSETS));
      return INITIAL_ASSETS;
    }
    
    try {
      return JSON.parse(stored);
    } catch {
      return INITIAL_ASSETS;
    }
  },

  addAsset: async (asset: Omit<Asset, 'id'>): Promise<Asset> => {
    await delay(500);
    const newAsset = { ...asset, id: Math.random().toString(36).substr(2, 9) };
    
    const stored = localStorage.getItem(STORAGE_KEY);
    const assets = stored ? JSON.parse(stored) : INITIAL_ASSETS;
    
    const updatedAssets = [...assets, newAsset];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAssets));
    
    return newAsset;
  },

  deleteAsset: async (id: string): Promise<void> => {
    await delay(500);
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return;
    
    const assets: Asset[] = JSON.parse(stored);
    const updatedAssets = assets.filter(a => a.id !== id);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAssets));
  }
};
