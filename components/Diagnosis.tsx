
import React from 'react';
import type { DiagnosisResult } from '../types';
import { CheckCircle, AlertTriangle, ArrowLeft, FileText, ZoomIn, TrendingDown, Droplet, PlusCircle, ShieldCheck, Leaf } from 'lucide-react';
import { Card } from './common/Card';

interface DiagnosisProps {
  result: DiagnosisResult;
  imagePreview: string | null;
  onReset: () => void;
  cropName: string;
}

const InfoList = ({ items }: { items: string[] }) => {
    if (!items || items.length === 0) {
        return <p className="text-gray-500 italic">No information available.</p>;
    }
    return (
        <ul className="list-disc pl-5 space-y-2 text-gray-700">
            {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
    );
};

const SectionCard = ({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) => (
    <Card>
        <div className="flex items-center gap-3 mb-3">
            <div className="bg-green-100 p-2 rounded-full">{icon}</div>
            <h3 className="text-lg font-bold text-gray-800">{title}</h3>
        </div>
        {children}
    </Card>
);

const Diagnosis: React.FC<DiagnosisProps> = ({ result, imagePreview, onReset, cropName }) => {
  const getSeverityChip = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'mild': return "bg-yellow-200 text-yellow-800";
      case 'moderate': return "bg-orange-200 text-orange-800";
      case 'severe': return "bg-red-200 text-red-800";
      default: return "bg-gray-200 text-gray-800";
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence > 0.9) return "text-green-600";
    if (confidence > 0.7) return "text-yellow-600";
    return "text-orange-600";
  }

  const isHealthy = result.diseaseName.toLowerCase() === 'healthy';

  return (
    <div className="space-y-4 animate-fade-in">
        <button onClick={onReset} className="flex items-center gap-2 text-green-700 font-semibold hover:underline">
            <ArrowLeft size={20} />
            Back to Dashboard
        </button>

        <Card>
            <h2 className="text-xl font-bold text-center text-green-800 mb-4">Diagnosis Report for {cropName}</h2>
            {imagePreview && (
              <img src={imagePreview} alt="Analyzed leaf" className="w-full h-48 object-cover rounded-lg mb-4 shadow-md" />
            )}

            <div className="text-center space-y-2">
                 <div className={`flex items-center justify-center gap-2 text-2xl font-bold ${isHealthy ? 'text-green-700' : 'text-red-700'}`}>
                    {isHealthy ? <CheckCircle /> : <AlertTriangle />}
                    <h3 className="">{result.diseaseName}</h3>
                </div>
                {!isHealthy && (
                     <div className="flex justify-center items-center gap-4 text-sm">
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getSeverityChip(result.severity)}`}>
                            {result.severity}
                        </span>
                        <span className={`font-semibold ${getConfidenceColor(result.confidence)}`}>
                            Confidence: {(result.confidence * 100).toFixed(1)}%
                        </span>
                    </div>
                )}
            </div>
        </Card>

        {isHealthy ? (
            <>
                <SectionCard title="Plant is Healthy" icon={<Leaf size={24} className="text-green-600" />}>
                    <p className="text-gray-700 mb-3">{result.description}</p>
                </SectionCard>
                 <SectionCard title="General Care Tips" icon={<Droplet size={24} className="text-cyan-600" />}>
                     <InfoList items={result.careRecommendations} />
                 </SectionCard>
                <SectionCard title="Prevention Tips" icon={<ShieldCheck size={24} className="text-indigo-600" />}>
                    <InfoList items={result.preventionTips} />
                </SectionCard>
            </>
        ) : (
            <>
                <SectionCard title="Description" icon={<FileText size={24} className="text-blue-600" />}>
                    <p className="text-gray-700">{result.description}</p>
                </SectionCard>
                
                <SectionCard title="Symptoms" icon={<ZoomIn size={24} className="text-purple-600" />}>
                    <InfoList items={result.symptoms} />
                </SectionCard>
                
                <SectionCard title="Impact on Plant" icon={<TrendingDown size={24} className="text-orange-600" />}>
                    <p className="text-gray-700">{result.impact}</p>
                </SectionCard>
                
                <SectionCard title="Immediate Care Actions" icon={<Droplet size={24} className="text-cyan-600" />}>
                    <InfoList items={result.careRecommendations} />
                </SectionCard>

                <Card>
                    <div className="flex items-center gap-3 mb-3">
                        <div className="bg-green-100 p-2 rounded-full"><PlusCircle size={24} className="text-green-600" /></div>
                        <h3 className="text-lg font-bold text-gray-800">Treatment Plan</h3>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <h4 className="font-semibold text-md text-gray-700 mb-2">Organic Solutions</h4>
                            <InfoList items={result.organicTreatments} />
                        </div>
                        <div className="border-t pt-4">
                            <h4 className="font-semibold text-md text-gray-700 mb-2">Chemical Solutions</h4>
                            <InfoList items={result.chemicalTreatments} />
                        </div>
                    </div>
                </Card>
                
                <SectionCard title="Prevention" icon={<ShieldCheck size={24} className="text-indigo-600" />}>
                    <InfoList items={result.preventionTips} />
                </SectionCard>
            </>
        )}

    </div>
  );
};

export default Diagnosis;
