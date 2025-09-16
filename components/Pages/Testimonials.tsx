import React from 'react';
import { MessageSquare, Star, User } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      title: 'Project Manager',
      company: 'Tech Innovations Inc.',
      content: 'John is an exceptional developer who consistently delivers high-quality work. His attention to detail and ability to solve complex problems makes him invaluable to our team.',
      rating: 5,
      avatar: '👩‍💼'
    },
    {
      name: 'Michael Chen',
      title: 'Lead Designer',
      company: 'StartupCorp',
      content: 'Working with John was a pleasure. He perfectly translated our designs into pixel-perfect, responsive interfaces. His communication and collaboration skills are top-notch.',
      rating: 5,
      avatar: '👨‍🎨'
    },
    {
      name: 'Emily Rodriguez',
      title: 'CEO',
      company: 'Digital Agency LLC',
      content: 'John helped us modernize our entire frontend stack. The performance improvements and user experience enhancements have significantly boosted our client satisfaction.',
      rating: 5,
      avatar: '👩‍💼'
    },
    {
      name: 'David Kim',
      title: 'Senior Developer',
      company: 'OpenSource Contributor',
      content: 'I have collaborated with John on several open source projects. His code quality is excellent and he is always willing to help other developers grow.',
      rating: 5,
      avatar: '👨‍💻'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={12}
        className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
      />
    ));
  };

  return (
    <div className="h-full max-h-[500px] overflow-y-auto">
      <div className="mb-4">
        <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
          <MessageSquare size={16} />
          Testimonials
        </h2>
        <div className="border-b border-border mb-3"></div>
      </div>
      
      <div className="space-y-4">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="border border-border bg-card p-3">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 bg-muted border border-border flex items-center justify-center rounded text-lg">
                {testimonial.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-sm">{testimonial.name}</h3>
                  <div className="flex items-center gap-1">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  {testimonial.title} at {testimonial.company}
                </p>
              </div>
            </div>
            
            <blockquote className="text-sm leading-relaxed italic border-l-2 border-accent pl-3">
              "{testimonial.content}"
            </blockquote>
          </div>
        ))}
        
        <div className="border border-dashed border-border bg-muted/50 p-4 text-center">
          <User size={24} className="mx-auto mb-2 text-muted-foreground" />
          <p className="text-sm text-muted-foreground mb-2">Want to work together?</p>
          <button className="btn-xp text-xs px-3 py-1">
            Get in Touch
          </button>
        </div>
      </div>
    </div>
  );
};