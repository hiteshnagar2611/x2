export interface CyberAttack {
  target: string;
  attack_type: string;
  summary: string;
  date: string;
}

export interface Malware {
  name: string;
  type: string;
  description: string;
}

export interface NewsArticle {
  headline: string;
  summary: string;
  url: string;
}

export interface Vulnerability {
    id: string;
    description: string;
    severity: string;
    score: number | null;
    url: string;
}

export interface ThreatMapData {
  source: {
    country: string;
    latitude: number;
    longitude: number;
  };
  target: {
    country: string;
    latitude: number;
    longitude: number;
  };
  attackType: string;
}