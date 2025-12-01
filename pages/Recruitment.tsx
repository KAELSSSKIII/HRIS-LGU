import React, { useState } from 'react';
import { Card, Button, Input } from '../components/Shared';
import { GeminiService } from '../services/geminiService';
import { Sparkles, Loader2 } from 'lucide-react';

export const Recruitment: React.FC = () => {
  const [jobTitle, setJobTitle] = useState('');
  const [department, setDepartment] = useState('');
  const [notes, setNotes] = useState('');
  const [generatedJD, setGeneratedJD] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!jobTitle) return;
    setLoading(true);
    const result = await GeminiService.generateJobDescription(jobTitle, department, notes);
    setGeneratedJD(result);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Recruitment & Job Posting</h1>
        <p className="text-slate-500">Create new job openings assisted by AI.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card title="Job Details">
           <div className="space-y-4">
             <Input 
               label="Job Title" 
               placeholder="e.g. Administrative Assistant III"
               value={jobTitle}
               onChange={(e) => setJobTitle(e.target.value)}
             />
             <Input 
               label="Department" 
               placeholder="e.g. City Treasurer's Office"
               value={department}
               onChange={(e) => setDepartment(e.target.value)}
             />
             <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">Key Requirements / Notes</label>
               <textarea 
                 className="block w-full rounded-md border-slate-300 shadow-sm border p-2 text-sm h-32"
                 placeholder="Enter specific skills, eligibility requirements (e.g. CS Prof), or other notes..."
                 value={notes}
                 onChange={(e) => setNotes(e.target.value)}
               ></textarea>
             </div>
             
             <div className="pt-2">
               <Button onClick={handleGenerate} disabled={loading} className="w-full flex items-center justify-center">
                 {loading ? <Loader2 className="animate-spin mr-2" size={18}/> : <Sparkles className="mr-2" size={18} />}
                 {loading ? 'Generating with Gemini...' : 'Generate Job Description'}
               </Button>
             </div>
           </div>
        </Card>

        {/* Output Area */}
        <Card title="Generated Description">
          <div className="bg-slate-50 p-4 rounded-md h-[500px] overflow-y-auto border border-slate-200">
            {generatedJD ? (
              <div className="prose prose-sm max-w-none text-slate-800 whitespace-pre-line">
                {generatedJD}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-400">
                <Sparkles size={48} className="mb-4 opacity-20" />
                <p>Enter details and click generate to create a job description.</p>
              </div>
            )}
          </div>
          {generatedJD && (
            <div className="mt-4 flex justify-end">
              <Button variant="outline" onClick={() => navigator.clipboard.writeText(generatedJD)}>Copy to Clipboard</Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};