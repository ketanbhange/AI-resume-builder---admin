import exp from 'constants'
import React from 'react'

function ExperiencePreview({ resumeInfo }) {
  return (
    <div className='my-6'>
      <h2 className='text-center font-bold text-sm mb-2'
        style={{
          color: resumeInfo?.themeColor
        }}
      >
        Professional Experience
      </h2>
      <hr
        style={{
          borderColor: resumeInfo?.themeColor
        }}
      />
      {resumeInfo?.experience.map((experience, index) => (
        <div key={index} className='my-5'>
          <h2
            className='text-sm font-bold'
            style={{
              color: resumeInfo?.themeColor
            }}
          >
            {experience?.title}
          </h2>
          <h2 className='text-xs flex justify-between'>
            {experience?.companyName}, {experience?.city}, {experience?.state}
            <span>
              {experience?.startDate} {experience?.currentlyWorking ? 'present' : experience.endDate}
            </span>
          </h2>
          <div
            className="text-xs leading-relaxed mt-2"
            style={{ listStyleType: 'disc', paddingLeft: '1.25rem' }}
            dangerouslySetInnerHTML={{ __html: experience?.workSummery }}
          ></div>
        </div>
      ))}
    </div>
  );
}

export default ExperiencePreview;
