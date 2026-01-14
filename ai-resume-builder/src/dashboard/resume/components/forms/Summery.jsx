import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ResumeInfoContext } from '@/context/ResumeInfoContext';
import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import GlobalApi from './../../../../../service/GlobalApi';
import { Brain, LoaderCircle } from 'lucide-react';
import { AIchatSession } from './../../../../../service/AIModal';

const prompt = `Job Title: {jobTitle}. 
Give me a summary for my resume within 4-5 lines in JSON format structured as:
{
  "JobTitle": "Job Title",
  "Summaries": {
    "Fresher": {
      "ExperienceLevel": "Fresher",
      "Summary": "..."
    },
    "Mid-Level": {
      "ExperienceLevel": "Mid-Level",
      "Summary": "..."
    },
    "Experienced": {
      "ExperienceLevel": "Experienced",
      "Summary": "..."
    }
  }
}`;

function Summery({ enabledNext }) {
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
  const [summery, setSummery] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState(null);
  const params = useParams();

  useEffect(() => {
    if (summery) {
      setResumeInfo({
        ...resumeInfo,
        summery: summery,
      });
    }
  }, [summery]);

  const GenerateSummeryFromAI = async () => {
    setLoading(true);
    const PROMPT = prompt.replace('{jobTitle}', resumeInfo?.jobTitle || 'Full Stack Developer');

    try {
      const result = await AIchatSession.sendMessage(PROMPT);
      const parsed = JSON.parse(result.response.text());
      setAiSuggestions(parsed.Summaries);
    } catch (error) {
      console.error('Error parsing AI response:', error);
      setAiSuggestions(null);
    } finally {
      setLoading(false);
    }
  };

  const onSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    const data = {
      data: {
        summery: summery,
      },
    };

    try {
      await GlobalApi.UpdateResumeDetail(params?.resumeId, data);
      enabledNext(true);
    } catch (error) {
      console.error('Error updating summary:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="p-5 shadow-lg rounded-lg border-t-primary border-t-4 mt-10">
        <h2 className="font-bold text-lg">Summary</h2>
        <p>Add a professional summary based on your job title</p>
        <form className="mt-7" onSubmit={onSave}>
          <div className="flex justify-between items-end">
            <label>Add Summary</label>
            <Button
              variant="outline"
              onClick={GenerateSummeryFromAI}
              type="button"
              size="sm"
              className="border-primary text-primary flex gap-2"
            >
              <Brain className="h-4 w-4" />
              Generate from AI
            </Button>
          </div>
          <Textarea
            className="mt-5"
            required
            value={summery}
            onChange={(e) => setSummery(e.target.value)}
          />
          <div className="mt-2 flex justify-end">
            <Button type="submit" disabled={loading}>
              {loading ? <LoaderCircle className="animate-spin mr-2" /> : 'Save'}
            </Button>
          </div>
        </form>
      </div>

      {aiSuggestions && (
        <div className="mt-8">
          <h2 className="text-lg font-bold mb-3">Suggestions</h2>
          {Object.entries(aiSuggestions).map(([level, details]) => (
            <div
              key={level}
              className="p-4 mb-4 border rounded shadow-sm bg-gray-50 hover:bg-gray-100 cursor-pointer"
              onClick={() => setSummery(details.Summary)}
            >
              <h3 className="font-semibold text-primary">{details.ExperienceLevel}</h3>
              <p className="text-sm mt-2">{details.Summary}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Summery;
