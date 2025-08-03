import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroBackground from "@/assets/hero-bg.jpg";
import ProfileSection from "@/components/ProfileSection";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden min-h-screen">
        {/* Background */}
        <div
          className="absolute inset-0 bg-gradient-hero"
          style={{
            backgroundImage: `url(${heroBackground})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundBlendMode: "overlay",
          }}
        />

        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-background/80" />

        {/* Hero Content */}
        <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto">
            {/* Floating icons */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <Code className="w-8 h-8 text-primary animate-float" />
                <Sparkles className="w-6 h-6 text-primary-glow absolute -top-2 -right-2 animate-pulse" />
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent animate-float">
              Henry
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed px-4">
              Crafting exceptional digital experiences through innovative
              projects and creative solutions
            </p>

            {/* CTA Button */}
            <Button
              variant="hero"
              size="lg"
              className="text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 rounded-full group w-full sm:w-auto max-w-xs sm:max-w-none"
              onClick={() => navigate("/projects")}
            >
              <span className="hidden sm:inline">View My Projects</span>
              <span className="sm:hidden">View Projects</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            {/* Decorative elements */}
            <div className="mt-16 flex justify-center space-x-8">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <div className="w-2 h-2 bg-primary-glow rounded-full animate-pulse delay-300" />
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-700" />
            </div>
          </div>
        </div>
      </div>

      {/* Profile Section */}
      <ProfileSection />
    </div>
  );
};

export default Index;
