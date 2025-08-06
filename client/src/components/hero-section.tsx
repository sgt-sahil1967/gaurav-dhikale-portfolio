import { ChevronDown, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="gradient-bg min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white animate-fade-in">
            <p className="text-lg mb-4 text-white/90">Hello, I'm</p>
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Gaurav<br />
              <span className="text-secondary">Dhikale</span>
            </h1>
            <h2 className="text-2xl lg:text-3xl mb-6 text-white/90 font-light">
              Digital Marketing Specialist
            </h2>
            <p className="text-lg mb-8 text-white/80 max-w-lg leading-relaxed">
              Transforming brands through strategic digital marketing, compelling content creation, and data-driven campaigns that drive engagement and growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => scrollToSection("contact")}
                className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-white/90 transition-all duration-300"
              >
                Get In Touch
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToSection("projects")}
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-primary transition-all duration-300"
              >
                View My Work
              </Button>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end animate-slide-up">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=600"
                alt="Professional headshot of Gaurav Dhikale"
                className="rounded-2xl shadow-2xl w-80 h-96 object-cover border-4 border-white/20"
              />
              <div className="absolute -bottom-4 -right-4 bg-secondary text-white p-4 rounded-xl shadow-lg">
                <TrendingUp className="h-8 w-8" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <button
        onClick={() => scrollToSection("about")}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce-slow"
      >
        <ChevronDown className="h-6 w-6" />
      </button>
    </section>
  );
}
