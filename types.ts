export interface Sensor {
  value: number;
  unit: string;
}

export interface SensorData {
  temperature: Sensor;
  humidity: Sensor;
  soilMoisture: Sensor;
  leafWetness: Sensor;
}

export interface HistoricalDataPoint {
  time: string;
  temperature: number;
  humidity: number;
  soilMoisture: number;
}

export interface DiagnosisResult {
  cropName: string;
  diseaseName: string;
  confidence: number;
  severity: 'Mild' | 'Moderate' | 'Severe' | 'Unknown';
  description: string;
  symptoms: string[];
  impact: string;
  careRecommendations: string[];
  organicTreatments: string[];
  chemicalTreatments: string[];
  preventionTips: string[];
}

export interface Crop {
    id: string;
    name: string;
}

export interface Alert {
    id: number;
    message: string;
    type: 'info' | 'warning' | 'danger';
    timestamp: Date;
}