import React from "react";
import { User, MapPin, Mail, Calendar } from "lucide-react";

export const About: React.FC = () => {
  return (
    <div className="h-full max-h-[500px] overflow-y-auto">
      <div className="mb-4">
        <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
          <User size={16} />
          About Me
        </h2>
        <div className="border-b border-border mb-3"></div>
      </div>

      <div className="space-y-4 text-sm">
        <div className="flex items-start gap-3">
          <div className="w-16 h-16 bg-muted border border-border flex items-center justify-center rounded">
            <User size={24} className="text-muted-foreground" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-xl font-secondary mb-1">
              John Adepelumi
            </h3>
            <p className="text-muted-foreground mb-2">Full Stack Engineer</p>
            <p className="leading-relaxed">
              Skilled in JavaScript, TypeScript, React, Next JS, Node.js, and
              AWS. At Evon Medics, automated data recovery restoring 6k+ records
              and improved authentication workflows for scalable clinical
              trials. At Broadshift Technologies, built a shift management
              system that optimized scheduling and cut operational costs.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            {/* <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={14} />
              <span>San Francisco, CA</span>
            </div> */}
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail size={14} />
              <span>johnadepelumi@yahoo.com</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar size={14} />
              <span>Available for new opportunities</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Skills</h4>
            <div className="flex flex-wrap gap-1">
              {[
                "React",
                "TypeScript",
                "JavaScript",
                "CSS",
                "HTML",
                "Node.js",
                "Git",
              ].map((skill) => (
                <span key={skill} className="btn-xp text-xs px-2 py-1">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Personal</h4>
          <p className="text-sm leading-relaxed">
            Hi there! I'm a Full Stack Engineer bubbling with code and coffee,
            with 4 years of experience under my belt. Building user-friendly web
            apps is my jam, and I love wielding JavaScript (React, Next.js,
            Node/Express) like a magic wand. Plus, I'm fluent in the language of
            the clouds, thanks to AWS services like Amplify, Cognito, Lambda,
            and DynamoDB.
            <br />
            <br />
            I started my coding journey on the frontend, sculpting pixel-perfect
            designs with React. But then I discovered the full-stack symphony,
            and now I relish being involved in every note, from conception to
            deployment. <br />
            deployment. <br />
            When I'm not knee-deep in code, you'll find me tickling the ivories
            on my guitar or diving into the latest tech trends. I'm always eager
            to learn and collaborate.
          </p>
        </div>
      </div>
    </div>
  );
};
