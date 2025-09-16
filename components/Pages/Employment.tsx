import React from 'react';
import { Briefcase, Calendar, MapPin, Building } from 'lucide-react';

export const Employment: React.FC = () => {
  const experiences = [
    {
      title: 'Senior Frontend Developer',
      company: 'Tech Innovations Inc.',
      location: 'San Francisco, CA',
      period: '2022 - Present',
      type: 'Full-time',
      description: 'Lead frontend development for enterprise web applications using React and TypeScript. Mentor junior developers and architect scalable component libraries.',
      achievements: [
        'Improved application performance by 40% through code optimization',
        'Led migration from JavaScript to TypeScript across 5 major projects',
        'Established design system used by 15+ developers'
      ]
    },
    {
      title: 'Frontend Developer',
      company: 'StartupCorp',
      location: 'San Jose, CA',
      period: '2020 - 2022',
      type: 'Full-time',
      description: 'Developed responsive web applications and progressive web apps for B2B clients. Collaborated closely with UX designers to implement pixel-perfect interfaces.',
      achievements: [
        'Built 10+ client projects from conception to deployment',
        'Reduced bundle size by 35% through optimization techniques',
        'Implemented automated testing increasing code coverage to 90%'
      ]
    },
    {
      title: 'Junior Web Developer',
      company: 'Digital Agency LLC',
      location: 'Remote',
      period: '2019 - 2020',
      type: 'Contract',
      description: 'Created marketing websites and landing pages for various clients. Gained experience with modern web development tools and frameworks.',
      achievements: [
        'Successfully delivered 25+ client websites',
        'Learned React, Vue.js, and modern CSS frameworks',
        'Maintained 98% client satisfaction rate'
      ]
    }
  ];

  return (
    <div className="h-full max-h-[500px] overflow-y-auto">
      <div className="mb-4">
        <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
          <Briefcase size={16} />
          Employment History
        </h2>
        <div className="border-b border-border mb-3"></div>
      </div>
      
      <div className="space-y-4">
        {experiences.map((exp, index) => (
          <div key={index} className="border border-border bg-card p-3">
            <div className="mb-3">
              <h3 className="font-semibold text-base mb-1">{exp.title}</h3>
              
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-2">
                <div className="flex items-center gap-1">
                  <Building size={10} />
                  <span>{exp.company}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={10} />
                  <span>{exp.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={10} />
                  <span>{exp.period}</span>
                </div>
                <span className="btn-xp px-2 py-1">{exp.type}</span>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
              {exp.description}
            </p>
            
            <div>
              <h4 className="font-semibold text-sm mb-2">Key Achievements:</h4>
              <ul className="space-y-1">
                {exp.achievements.map((achievement, idx) => (
                  <li key={idx} className="text-sm flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};