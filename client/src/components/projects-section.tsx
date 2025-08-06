import { ArrowRight } from "lucide-react";

export default function ProjectsSection() {
  const projects = [
    {
      title: "Lead Generation Campaign",
      description: "Successful telecalling campaign that acquired 7 new clients for digital marketing services within 6 days.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
      tags: ["Analytics", "Campaign"],
      metric: "ROI: 250%",
      color: "primary"
    },
    {
      title: "Content Strategy Development",
      description: "Created comprehensive content strategies and managed social media platforms to improve engagement rates.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
      tags: ["Content", "Social Media"],
      metric: "Engagement: +45%",
      color: "secondary"
    },
    {
      title: "SEO Optimization Project",
      description: "Conducted analytical research and implemented SEO strategies to improve online visibility and search rankings.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
      tags: ["SEO", "Research"],
      metric: "Traffic: +60%",
      color: "primary"
    },
    {
      title: "Financial Market Campaigns",
      description: "Developed and executed marketing campaigns for financial services, focusing on risk-reward analysis presentations.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
      tags: ["Meta Ads", "Finance"],
      metric: "Conversion: +35%",
      color: "secondary"
    },
    {
      title: "Brand Copywriting Portfolio",
      description: "Created compelling marketing content and practiced persuasive writing techniques to boost brand engagement.",
      image: "https://images.unsplash.com/photo-1542435503-956c469947f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
      tags: ["Copywriting", "Brand"],
      metric: "Engagement: +50%",
      color: "primary"
    },
    {
      title: "Visual Content Creation",
      description: "Collaborated with design teams to develop creative visual assets and ensure brand consistency across platforms.",
      image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300",
      tags: ["Design", "Visual"],
      metric: "Brand Consistency: 95%",
      color: "secondary"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">Projects & Campaigns</h2>
          <p className="text-xl text-muted-foreground">Showcasing my marketing expertise and successful campaigns</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-card rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group border">
              <img 
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-6">
                <div className="flex items-center mb-3">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className={`px-2 py-1 rounded text-xs font-medium mr-2 ${
                        project.color === 'primary' 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-secondary text-secondary-foreground'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-4">
                  {project.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className={`font-semibold ${
                    project.color === 'primary' ? 'text-primary' : 'text-secondary'
                  }`}>
                    {project.metric}
                  </span>
                  <ArrowRight className={`h-5 w-5 text-muted-foreground group-hover:${
                    project.color === 'primary' ? 'text-primary' : 'text-secondary'
                  } transition-colors duration-300`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
