import React from 'react';

// Add the Experience type

type Experience = {
  company: string;
  role: string;
  timeframe: string;
  achievements: string[];
  images: { src: string; width: number; height: number }[];
};

const About = () => {
  return (
    <div>
      {/* Other code */}
      <SomeComponent
        items={(about.work.experiences as Experience[]).map((experience) => experience.company)}
      />
      {/* Other code */}
      {(about.work.experiences as Experience[]).map((experience, index) => (
        <ExperienceItem key={index} experience={experience} />
      ))}
    </div>
  );
};

export default About;