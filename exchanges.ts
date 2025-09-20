// data/exchanges.ts
export type Exchange = {
  name: string;
  rewardJpy: number;
  condition: string;
  url: string;
  logo?: string;
  notes?: string;
};

export const exchanges: Exchange[] = [
  {
    name: "Coincheck",
    rewardJpy: 0, // あとでASPの最新値に置き換える
    condition: "口座開設後の取引",
    url: "https://your-aff-link/coincheck",
    notes: "キャンペーンで変動あり"
  },
  {
    name: "bitFlyer",
    rewardJpy: 0,
    condition: "口座開設後の取引",
    url: "https://your-aff-link/bitflyer"
  },
  {
    name: "GMOコイン",
    rewardJpy: 0,
    condition: "口座開設",
    url: "https://your-aff-link/gmo"
  },
  {
    name: "bitbank",
    rewardJpy: 0,
    condition: "口座開設",
    url: "https://your-aff-link/bitbank"
  }
];
