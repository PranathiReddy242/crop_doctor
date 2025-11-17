
import React, { useState, useCallback, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import Diagnosis from './components/Diagnosis';
import Monitor from './components/Monitor';
import Alerts from './components/Alerts';
import BottomNav from './components/BottomNav';
import { useMockSensors } from './hooks/useMockSensors';
import { analyzeCropImage } from './services/geminiService';
import type { DiagnosisResult, Alert } from './types';
import { TEMP_THRESHOLD, HUMIDITY_THRESHOLD } from './constants';
import { Spinner } from './components/common/Spinner';

type View = 'dashboard' | 'monitor' | 'alerts' | 'diagnosis';

const App: React.FC = () => {
  // FIX: Replaced `Omit<View, 'diagnosis'>` with the explicit union type to fix a TypeScript error.
  const [view, setView] = useState<'dashboard' | 'monitor' | 'alerts'>('dashboard');
  const [diagnosisResult, setDiagnosisResult] = useState<DiagnosisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  const { sensorData, historicalData } = useMockSensors();

  useEffect(() => {
    const lastData = sensorData;
    const newAlerts: Alert[] = [];
    if (lastData.temperature.value > TEMP_THRESHOLD.high) {
      newAlerts.push({ id: Date.now() + 1, message: `High temperature warning: ${lastData.temperature.value.toFixed(1)}°C`, type: 'warning', timestamp: new Date() });
    }
    if (lastData.humidity.value > HUMIDITY_THRESHOLD.high) {
      newAlerts.push({ id: Date.now() + 2, message: `High humidity warning: ${lastData.humidity.value.toFixed(1)}%`, type: 'warning', timestamp: new Date() });
    }

    if(newAlerts.length > 0){
        setAlerts(prevAlerts => {
            const latestMessages = new Set(prevAlerts.slice(0, 5).map(a => a.message));
            const filteredNewAlerts = newAlerts.filter(a => !latestMessages.has(a.message));
            return [...filteredNewAlerts, ...prevAlerts].slice(0, 20);
        });
    }
  }, [sensorData]);


  const handleImageAnalysis = useCallback(async (imageDataUrl: string) => {
    setIsLoading(true);
    setError(null);
    setImagePreview(imageDataUrl);

    try {
      const result = await analyzeCropImage(imageDataUrl, sensorData);
      setDiagnosisResult(result);
      if (result.diseaseName.toLowerCase() !== 'healthy') {
        setAlerts(prev => [{
            id: Date.now(),
            message: `New diagnosis for ${result.cropName}: ${result.diseaseName}`,
            type: 'info',
            timestamp: new Date()
        }, ...prev]);
      }
    } catch (e) {
      const error = e as Error;
      setError('Failed to analyze image. Please try again. ' + error.message);
      setDiagnosisResult(null);
    } finally {
      setIsLoading(false);
    }
  }, [sensorData]);

  const resetDiagnosis = () => {
    setDiagnosisResult(null);
    setImagePreview(null);
    setView('dashboard');
  };

  const renderView = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full pt-20">
          <Spinner />
          <p className="text-green-800 mt-4">Identifying plant and analyzing health...</p>
          {imagePreview && <img src={imagePreview} alt="Analysis preview" className="mt-4 w-48 h-48 object-cover rounded-lg shadow-lg"/>}
        </div>
      );
    }

    if (diagnosisResult) {
      return <Diagnosis result={diagnosisResult} imagePreview={imagePreview} onReset={resetDiagnosis} cropName={diagnosisResult.cropName} />;
    }

    if (error) {
       return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
          <p className="text-red-600 mb-4">{error}</p>
          <button onClick={resetDiagnosis} className="px-4 py-2 bg-green-600 text-white rounded-lg">Try Again</button>
        </div>
      );
    }

    switch (view) {
      case 'dashboard':
        return (
          <Dashboard
            sensorData={sensorData}
            onAnalyze={handleImageAnalysis}
          />
        );
      case 'monitor':
        return <Monitor historicalData={historicalData} />;
      case 'alerts':
        return <Alerts alerts={alerts} />;
      default:
        return <Dashboard
            sensorData={sensorData}
            onAnalyze={handleImageAnalysis}
          />;
    }
  };

  return (
    <div className="bg-green-50 min-h-screen font-sans text-gray-800 flex flex-col">
      <header className="bg-white shadow-md p-4 sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-green-800 text-center">🌾 AI Crop Doctor</h1>
      </header>
      <main className="flex-grow p-4 pb-20">
        {renderView()}
      </main>
      <BottomNav activeView={view} setView={setView} alertCount={alerts.filter(a=> a.type === 'warning').length}/>
    </div>
  );
};

export default App;