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
        <div className="flex flex-col items-center text-center justify-center min-h-screen">
          <div className="text-white animate-fade-in max-w-5xl">
            <p className="text-lg mb-4 text-white/90">Hello, I'm</p>
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">Gaurav</span><br />
              <span className="text-secondary">Dhikale</span>
            </h1>
            <h2 className="text-2xl lg:text-3xl mb-6 text-white/90 font-light">
              Data Analyst
            </h2>
            <p className="text-lg mb-8 text-white/80 max-w-3xl mx-auto leading-relaxed">
              Transforming raw data into actionable insights through advanced analytics, statistical modeling, and data visualization to drive informed business decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={() => scrollToSection("contact")}
                className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-white/90 transition-all duration-300 min-w-[160px]"
              >
                Get In Touch
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToSection("projects")}
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-primary transition-all duration-300 min-w-[160px] bg-transparent"
              >
                <span className="text-white group-hover:text-primary">View My Work</span>
              </Button>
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
