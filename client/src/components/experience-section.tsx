import { CheckCircle } from "lucide-react";

export default function ExperienceSection() {
  const experiences = [
    {
      title: "Marketing Intern (Finance Sector)",
      company: "Big Bulls (Remote)",
      period: "July 2025 - Present",
      type: "ongoing",
      responsibilities: [
        "Acquiring clients and presenting financial market insights",
        "Learned risk-reward analysis in stocks, commodities, and currency markets"
      ]
    },
    {
      title: "Research & Content Writing Intern",
      company: "Cannibals Media LLP",
      period: "June 2025",
      type: "completed",
      responsibilities: [
        "Conducted analytical research and published content on Google Reviews",
        "Demonstrated responsibility and strong communication throughout the internship"
      ]
    },
    {
      title: "Copywriting Intern",
      company: "InAmigos Foundation via Internshala",
      period: "May 2025 - June 2025",
      type: "completed",
      responsibilities: [
        "Created compelling marketing content for various platforms",
        "Practiced persuasive writing techniques to boost engagement"
      ]
    },
    {
      title: "Graphic Design Intern",
      company: "NearToCollege",
      period: "Jan 2025 - May 2025",
      type: "completed",
      responsibilities: [
        "Collaborated with Tech and Design teams to develop creative visual assets",
        "Ensured consistency in brand messaging across all visual communications"
      ]
    },
    {
      title: "Digital Marketing Intern",
      company: "One Stop (Remote)",
      period: "Mar 2025 - May 2025",
      type: "completed",
      responsibilities: [
        "Managed social media platforms and created content strategies",
        "Coordinated with cross-functional teams to execute design and content tasks"
      ]
    },
    {
      title: "Freelance Telecalling & Sales Campaign",
      company: "Nashik",
      period: "March 2023 - March 2025",
      type: "freelance",
      responsibilities: [
        "Acquired 7 clients in 6 days for digital marketing services",
        "Built lead lists, pitched services, and onboarded new clients"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-muted/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">Work Experience</h2>
          <p className="text-xl text-muted-foreground">My professional journey and achievements</p>
        </div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary to-secondary hidden md:block"></div>
          
          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <div key={index} className="relative flex flex-col md:flex-row md:items-center group">
                <div className={`hidden md:block absolute left-6 w-4 h-4 rounded-full border-4 border-white shadow-lg ${
                  experience.type === 'ongoing' ? 'bg-primary' : 
                  experience.type === 'freelance' ? 'bg-accent' : 'bg-secondary'
                }`}></div>
                <div className="md:ml-16 bg-card rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105 border">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{experience.title}</h3>
                      <p className={`font-semibold ${
                        experience.type === 'ongoing' ? 'text-primary' : 
                        experience.type === 'freelance' ? 'text-accent' : 'text-secondary'
                      }`}>{experience.company}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium mt-2 lg:mt-0 self-start ${
                      experience.type === 'ongoing' ? 'bg-primary/10 text-primary' :
                      experience.type === 'freelance' ? 'bg-accent/10 text-accent' : 'bg-secondary/10 text-secondary'
                    }`}>
                      {experience.period}
                    </span>
                  </div>
                  <ul className="text-muted-foreground space-y-2">
                    {experience.responsibilities.map((responsibility, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle className={`mt-1 mr-3 h-4 w-4 ${
                          experience.type === 'ongoing' ? 'text-primary' : 'text-secondary'
                        }`} />
                        {responsibility}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
