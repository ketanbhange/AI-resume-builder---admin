import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import React, { useContext, useEffect, useState } from 'react';
import RichTextEditor from '../RichTextEditor';
import { ResumeInfoContext } from '@/context/ResumeInfoContext';
import { useParams } from 'react-router-dom';
import GlobalApi from './../../../../../service/GlobalApi';
import { toast } from 'sonner';
import { LoaderCircle } from 'lucide-react';

const formField = {
  title: '',
  companyName: '',
  city: '',
  state: '',
  startDate: '',
  endDate: '',
  workSummery: '',
};

function Experience() {
  const [experienceList, setExperienceList] = useState([formField]);
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
  const [loading, setLoading] = useState(false);
  const params = useParams();

  useEffect(() => {
    if (resumeInfo?.experience?.length > 0) {
      setExperienceList(resumeInfo.experience);
    }
  }, []);

  const handleChange = (index, event) => {
    const { name, value } = event.target;
    const newEntries = [...experienceList];
    newEntries[index][name] = value;
    setExperienceList(newEntries);
  };

  const AddNewExperience = () => {
    setExperienceList([...experienceList, formField]);
  };

  const RemoveExperience = () => {
    setExperienceList((prev) => prev.slice(0, -1));
  };

  const handleRichTextEditor = (e, name, index) => {
    const newEntries = [...experienceList];
    newEntries[index][name] = e.target.value;
    setExperienceList(newEntries);
  };

  useEffect(() => {
    setResumeInfo({
      ...resumeInfo,
      experience: experienceList,
    });
  }, [experienceList]);

  const onSave = () => {
    setLoading(true);
    const data = {
      data: {
        experience: experienceList.map(({ id, ...rest }) => rest),
      },
    };

    GlobalApi.UpdateResumeDetail(params?.resumeId, data).then(
      (res) => {
        console.log(res);
        setLoading(false);
        toast('Details updated!');
      },
      (error) => {
        console.error(error);
        setLoading(false);
      }
    );
  };

  return (
    <div>
      <div className='p-5 shadow-lg rounded-lg border-t-primary border-t-4 mt-10'>
        <h2 className='font-bold text-lg'>Professional Experience</h2>
        <p>Add your previous job experience</p>
        <div>
          {experienceList.map((item, index) => (
            <div key={index}>
              <div className='grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg'>
                <div>
                  <label className='text-xs'>Position title</label>
                  <Input name='title' onChange={(e) => handleChange(index, e)} value={item.title} />
                </div>
                <div>
                  <label className='text-xs'>Company Name</label>
                  <Input name='companyName' onChange={(e) => handleChange(index, e)} value={item.companyName} />
                </div>
                <div>
                  <label className='text-xs'>City</label>
                  <Input name='city' onChange={(e) => handleChange(index, e)} value={item.city} />
                </div>
                <div>
                  <label className='text-xs'>State</label>
                  <Input name='state' onChange={(e) => handleChange(index, e)} value={item.state} />
                </div>
                <div>
                  <label className='text-xs'>Start Date</label>
                  <Input type='date' name='startDate' onChange={(e) => handleChange(index, e)} value={item.startDate} />
                </div>
                <div>
                  <label className='text-xs'>End Date</label>
                  <Input type='date' name='endDate' onChange={(e) => handleChange(index, e)} value={item.endDate} />
                </div>
                <div className='col-span-2'>
                  <RichTextEditor
                    index={index}
                    onRichTextEditorChange={(e) => handleRichTextEditor(e, 'workSummery', index)}
                    defaultValue={item?.workSummery}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className='flex justify-between'>
          <div className='flex gap-2'>
            <Button variant='outline' onClick={AddNewExperience} className='text-primary'>
              + Add More Experience
            </Button>
            <Button variant='outline' onClick={RemoveExperience} className='text-primary'>
              - Remove
            </Button>
          </div>
          <Button onClick={onSave} disabled={loading}>
            {loading ? <LoaderCircle className='animate-spin' /> : 'Save'}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Experience;
