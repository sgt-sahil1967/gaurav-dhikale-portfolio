import { useEffect, useRef, useState } from "react";
import { BarChart3, Facebook, Search, PenTool } from "lucide-react";

export default function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skills = [
    { name: "Google Analytics", level: 90, category: "marketing" },
    { name: "Meta Ads Manager", level: 85, category: "marketing" },
    { name: "HubSpot", level: 80, category: "marketing" },
    { name: "Canva", level: 95, category: "creative" },
    { name: "Copywriting", level: 88, category: "creative" },
    { name: "Data Analysis", level: 82, category: "creative" },
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">Skills & Technologies</h2>
          <p className="text-xl text-muted-foreground">Tools and technologies I use to drive marketing success</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 rounded-xl hover:shadow-lg transition-all duration-300">
            <div className="bg-primary text-primary-foreground p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Analytics</h3>
            <p className="text-muted-foreground text-sm">Google Analytics, Data Analysis</p>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-950 dark:to-teal-900 rounded-xl hover:shadow-lg transition-all duration-300">
            <div className="bg-secondary text-secondary-foreground p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Facebook className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Meta Ads</h3>
            <p className="text-muted-foreground text-sm">Facebook & Instagram Campaigns</p>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 rounded-xl hover:shadow-lg transition-all duration-300">
            <div className="bg-primary text-primary-foreground p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">SEO & SEM</h3>
            <p className="text-muted-foreground text-sm">Search Engine Optimization</p>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-950 dark:to-teal-900 rounded-xl hover:shadow-lg transition-all duration-300">
            <div className="bg-secondary text-secondary-foreground p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <PenTool className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Content Creation</h3>
            <p className="text-muted-foreground text-sm">Copywriting, Visual Content</p>
          </div>
        </div>
        
        {/* Skill Progress Bars */}
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-xl font-semibold text-foreground mb-6">Marketing Tools</h4>
            <div className="space-y-4">
              {skills.filter(skill => skill.category === "marketing").map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-foreground font-medium">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full skill-bar transition-all duration-1000 ease-in-out"
                      style={{ width: isVisible ? `${skill.level}%` : '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-xl font-semibold text-foreground mb-6">Creative & Technical</h4>
            <div className="space-y-4">
              {skills.filter(skill => skill.category === "creative").map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-foreground font-medium">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="bg-muted rounded-full h-2">
                    <div 
                      className="bg-secondary h-2 rounded-full skill-bar transition-all duration-1000 ease-in-out"
                      style={{ width: isVisible ? `${skill.level}%` : '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
