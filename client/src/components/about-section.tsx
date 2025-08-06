export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate about creating dynamic marketing strategies and data-driven campaigns
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">Professional Summary</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              An accomplished and astute marketing professional with hands-on experience in digital marketing, content creation, and strategic campaign development. Expert in leveraging HubSpot, Canva, Mailchimp, and Google Analytics for high-impact marketing initiatives.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Currently pursuing B.Tech in Computer Science & Engineering at Sandip University (2023-2027), combining technical expertise with marketing prowess to deliver innovative digital solutions.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-card rounded-xl shadow-sm border">
                <div className="text-3xl font-bold text-primary mb-2">7+</div>
                <div className="text-muted-foreground">Clients Acquired</div>
              </div>
              <div className="text-center p-4 bg-card rounded-xl shadow-sm border">
                <div className="text-3xl font-bold text-secondary mb-2">5+</div>
                <div className="text-muted-foreground">Internships Completed</div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-900 rounded-xl p-6 text-green-400 font-mono text-sm overflow-x-auto">
            <div className="mb-4">
              <span className="text-purple-400">class</span> <span className="text-yellow-400">DigitalMarketer</span>:
            </div>
            <div className="ml-4 space-y-2">
              <div><span className="text-blue-400">def</span> <span className="text-yellow-400">__init__</span>(self):</div>
              <div className="ml-4 space-y-1">
                <div>self.name = <span className="text-orange-400">"Gaurav Dhikale"</span></div>
                <div>self.role = <span className="text-orange-400">"Digital Marketing Specialist"</span></div>
                <div>self.skills = [</div>
                <div className="ml-4">
                  <div><span className="text-orange-400">"SEO & SEM"</span>,</div>
                  <div><span className="text-orange-400">"Content Marketing"</span>,</div>
                  <div><span className="text-orange-400">"Meta Ads"</span>,</div>
                  <div><span className="text-orange-400">"Google Analytics"</span></div>
                </div>
                <div>]</div>
                <div>self.education = <span className="text-orange-400">"B.Tech CSE (2023-2027)"</span></div>
                <div>self.location = <span className="text-orange-400">"Nashik, Maharashtra"</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
