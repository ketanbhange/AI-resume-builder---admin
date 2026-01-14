import { Button } from '@/components/ui/button';
import { ResumeInfoContext } from '@/context/ResumeInfoContext';
import { Brain, LoaderCircle } from 'lucide-react';
import React, { useContext, useState } from 'react';
import {
  BtnBold,
  BtnBulletList,
  BtnClearFormatting,
  BtnItalic,
  BtnLink,
  BtnNumberedList,
  BtnStrikeThrough,
  BtnUnderline,
  Editor,
  EditorProvider,
  Separator,
  Toolbar,
} from 'react-simple-wysiwyg';
import { AIchatSession } from './../../../../service/AIModal';
import { toast } from 'sonner';

const PROMPT =
  'position titile: {positionTitle} , Depends on position title give me 5-7 bullet points for my experience in resume , give me result in HTML tags';

function RichTextEditor({ onRichTextEditorChange, index,  defaultValue }) {
  const [value, setValue] = useState( defaultValue);
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
  const [loading, setLoading] = useState(false);

  const GenerateSummeryFromAI = async () => {
    setLoading(true);
    if (!resumeInfo.experience[index].title) {
      toast('Please Add Position Title');
      setLoading(false);
      return;
    }

    const prompt = PROMPT.replace('{positionTitle}', resumeInfo.experience[index].title);
    const result = await AIchatSession.sendMessage(prompt);

    const rawText = await result.response.text();
    console.log(rawText);
    const resp = JSON.parse(rawText);

    // ✅ Convert bulletPoints array to HTML and set as value
    setValue(`<ul>${resp.bulletPoints.map(point => `<li>${point}</li>`).join('')}</ul>`);
    setLoading(false);
  };

  return (
    <div>
      <div className='flex justify-between my-2'>
        <label className='text-xs'>Summery</label>
        <Button
          variant='outline'
          size='sm'
          onClick={GenerateSummeryFromAI}
          className='flex gap-2 border-primary text-primary'
        >
          {loading ? (
            <LoaderCircle className='animate-spin' />
          ) : (
            <>
              <Brain className='h-4 w-4' />
              Generate from AI
            </>
          )}
        </Button>
      </div>

      <EditorProvider>
        <Editor
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            onRichTextEditorChange(e);
          }}
          className="text-xs"
        >
          <Toolbar>
            <BtnBold />
            <BtnItalic />
            <BtnUnderline />
            <BtnStrikeThrough />
            <Separator />
            <BtnNumberedList />
            <BtnBulletList />
            <Separator />
            <BtnLink />
            <BtnClearFormatting />
          </Toolbar>
        </Editor>
      </EditorProvider>
    </div>
  );
}

export default RichTextEditor;
