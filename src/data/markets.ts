export type ThemeCluster =
  | 'AI Compute & Grid'
  | 'Robotics & Thermal'
  | 'Liquidity & FinTech';

export interface WatchedStock {
  code: string;
  exchange: 'SSE' | 'SZSE';
  zhName: string;
  enName: string;
  cluster: ThemeCluster;
  shortTag: string;
  node: { x: number; y: number };
  thesis: string;
  indicators: string[];
  factors: [number, number, number, number, number];
}

export interface SynergyEdge {
  from: string;
  to: string;
  relation: string;
}

export const factorLabels = [
  'AI Synergy',
  'Moat',
  'Elasticity',
  'Capex Cycle',
  'Infra / Macro',
] as const;

export const themeClusters: ThemeCluster[] = [
  'AI Compute & Grid',
  'Robotics & Thermal',
  'Liquidity & FinTech',
];

export const watchedStocks: WatchedStock[] = [
  {
    code: '601138.SH',
    exchange: 'SSE',
    zhName: '工业富联',
    enName: 'Foxconn Industrial Internet',
    cluster: 'AI Compute & Grid',
    shortTag: 'AI Servers',
    node: { x: 148, y: 92 },
    thesis:
      'Core AI server ODM & high-speed switch manufacturer anchored in global hyperscaler compute capex.',
    indicators: [
      'AI server rack shipments',
      'Hyperscaler capex guidance',
      'High-speed switch mix',
    ],
    factors: [96, 86, 76, 94, 62],
  },
  {
    code: '002837.SZ',
    exchange: 'SZSE',
    zhName: '英维克',
    enName: 'Envicool',
    cluster: 'AI Compute & Grid',
    shortTag: 'Liquid Cooling',
    node: { x: 350, y: 78 },
    thesis:
      'Full-chain precision thermal control leader benefiting from data-center cold-plate liquid cooling and energy-storage thermal demand.',
    indicators: [
      'Cold-plate liquid cooling penetration',
      'AIDC & energy-storage thermal orders',
      'Component self-supply ratio',
    ],
    factors: [90, 85, 82, 88, 68],
  },
  {
    code: '000682.SZ',
    exchange: 'SZSE',
    zhName: '东方电子',
    enName: 'Dongfang Electronics',
    cluster: 'AI Compute & Grid',
    shortTag: 'Smart Grid & VPP',
    node: { x: 136, y: 218 },
    thesis:
      'Power distribution automation and virtual power plant (VPP) specialist riding grid digitization and AI power-load balancing.',
    indicators: [
      'State Grid & Southern Grid tenders',
      'Distribution network capex',
      'Virtual power plant dispatch',
    ],
    factors: [72, 82, 64, 78, 95],
  },
  {
    code: '002050.SZ',
    exchange: 'SZSE',
    zhName: '三花智控',
    enName: 'Sanhua Intelligent Controls',
    cluster: 'Robotics & Thermal',
    shortTag: 'Thermal & Actuators',
    node: { x: 392, y: 186 },
    thesis:
      'Global thermal management valve and pump leader expanding precision mechatronics into humanoid robot bionic actuators.',
    indicators: [
      'Global EV thermal content per vehicle',
      'Humanoid actuator sampling & mass production',
      'Overseas factory ramp',
    ],
    factors: [84, 94, 74, 92, 58],
  },
  {
    code: '601689.SH',
    exchange: 'SSE',
    zhName: '拓普集团',
    enName: 'Tuopu Group',
    cluster: 'Robotics & Thermal',
    shortTag: 'Robotics & Chassis',
    node: { x: 548, y: 138 },
    thesis:
      'Platform Tier-1 supplier spanning lightweight smart EV chassis, automotive electronics, and linear/rotary robot actuators.',
    indicators: [
      'Robotic electric actuator progress',
      'Smart braking & suspension adoption',
      'Key EV customer volume',
    ],
    factors: [86, 89, 80, 90, 55],
  },
  {
    code: '601555.SH',
    exchange: 'SSE',
    zhName: '东吴证券',
    enName: 'Soochow Securities',
    cluster: 'Liquidity & FinTech',
    shortTag: 'Brokerage Beta',
    node: { x: 306, y: 282 },
    thesis:
      'Regional institutional and wealth-management brokerage tracking A-share market turnover, policy tailwinds, and IPO activity.',
    indicators: [
      'A-share daily market turnover',
      'Margin financing balance',
      'Capital-market policy catalysts',
    ],
    factors: [52, 74, 88, 68, 92],
  },
  {
    code: '600095.SH',
    exchange: 'SSE',
    zhName: '湘财股份',
    enName: 'Xiangcai Co.',
    cluster: 'Liquidity & FinTech',
    shortTag: 'FinTech & Beta',
    node: { x: 514, y: 278 },
    thesis:
      'High-elasticity FinTech-oriented brokerage proxy sensitive to retail risk appetite, trading volume surges, and financial software synergy.',
    indicators: [
      'Retail sentiment & volume velocity',
      'FinTech ecosystem synergy',
      'Sector beta elasticity',
    ],
    factors: [64, 68, 96, 65, 88],
  },
];

export const synergyEdges: SynergyEdge[] = [
  { from: '601138.SH', to: '002837.SZ', relation: 'AI rack cooling' },
  { from: '601138.SH', to: '000682.SZ', relation: 'Compute power load' },
  { from: '002837.SZ', to: '002050.SZ', relation: 'Thermal tech' },
  { from: '002050.SZ', to: '601689.SH', relation: 'Humanoid actuators' },
  { from: '601555.SH', to: '600095.SH', relation: 'Liquidity beta' },
  { from: '000682.SZ', to: '601555.SH', relation: 'Macro cycle' },
];
