import React from 'react';
import { Folder, ExternalLink, Github, Globe } from 'lucide-react';

export const Projects: React.FC = () => {
  const projects = [
    {
      name: 'E-Commerce Dashboard',
      description: 'React-based admin dashboard with real-time analytics and inventory management.',
      tech: ['React', 'TypeScript', 'Chart.js', 'Tailwind CSS'],
      github: 'https://github.com/example/dashboard',
      demo: 'https://dashboard-demo.example.com',
      status: 'Completed'
    },
    {
      name: 'Weather App',
      description: 'Progressive Web App for weather forecasting with location-based services.',
      tech: ['React', 'PWA', 'OpenWeather API', 'CSS Modules'],
      github: 'https://github.com/example/weather',
      demo: 'https://weather.example.com',
      status: 'In Progress'
    },
    {
      name: 'Task Manager',
      description: 'Collaborative task management tool with drag-and-drop interface.',
      tech: ['React', 'Redux', 'Node.js', 'MongoDB'],
      github: 'https://github.com/example/tasks',
      demo: null,
      status: 'Completed'
    }
  ];

  return (
    <div className="h-full max-h-[500px] overflow-y-auto">
      <div className="mb-4">
        <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
          <Folder size={16} />
          My Projects
        </h2>
        <div className="border-b border-border mb-3"></div>
      </div>
      
      <div className="space-y-4">
        {projects.map((project, index) => (
          <div key={index} className="border border-border bg-card p-3">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <Folder size={14} className="text-accent" />
                <h3 className="font-semibold">{project.name}</h3>
              </div>
              <span className={`text-xs px-2 py-1 rounded ${
                project.status === 'Completed' 
                  ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                  : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
              }`}>
                {project.status}
              </span>
            </div>
            
            <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
              {project.description}
            </p>
            
            <div className="mb-3">
              <div className="flex flex-wrap gap-1">
                {project.tech.map((tech) => (
                  <span key={tech} className="btn-xp text-xs px-2 py-1">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="flex gap-2">
              <button className="btn-xp text-xs px-2 py-1 flex items-center gap-1">
                <Github size={10} />
                View Code
              </button>
              {project.demo && (
                <button className="btn-xp text-xs px-2 py-1 flex items-center gap-1">
                  <ExternalLink size={10} />
                  Live Demo
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};