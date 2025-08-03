import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Code,
  Palette,
  Zap,
  Globe,
  Heart,
  Coffee,
  Music,
  BookOpen,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
} from "lucide-react";

const ProfileSection = () => {
  const passions = [
    {
      icon: Code,
      label: "Coding",
      description: "Building innovative solutions",
    },
    {
      icon: Palette,
      label: "Design",
      description: "Creating beautiful interfaces",
    },
    { icon: Zap, label: "Performance", description: "Optimizing for speed" },
    {
      icon: Globe,
      label: "Web Tech",
      description: "Exploring new technologies",
    },
    {
      icon: Heart,
      label: "User Experience",
      description: "Crafting delightful interactions",
    },
    {
      icon: Coffee,
      label: "Problem Solving",
      description: "Tackling complex challenges",
    },
  ];

  const skills = [
    "React",
    "TypeScript",
    "Next.js",
    "Tailwind CSS",
    "Node.js",
    "Python",
    "PostgreSQL",
    "AWS",
    "Docker",
    "Git",
  ];

  const socialLinks = [
    { icon: Github, href: "https://github.com/henry", label: "GitHub" },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/henry",
      label: "LinkedIn",
    },
    { icon: Mail, href: "mailto:henry@example.com", label: "Email" },
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="relative inline-block mb-6">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-primary flex items-center justify-center text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
              H
            </div>
            <div className="absolute -bottom-2 -right-2 w-6 h-6 sm:w-8 sm:h-8 bg-green-500 rounded-full border-4 border-background flex items-center justify-center">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white rounded-full animate-pulse"></div>
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Henry
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground mb-6 max-w-2xl mx-auto px-4">
            Passionate Frontend Developer crafting exceptional digital
            experiences with modern technologies
          </p>

          {/* Social Links */}
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-8 px-4">
            {socialLinks.map((link) => (
              <Button
                key={link.label}
                variant="outline"
                size="sm"
                className="group w-full sm:w-auto"
                asChild
              >
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <link.icon className="w-4 h-4 group-hover:text-primary transition-colors" />
                  <span className="ml-2">{link.label}</span>
                  <ExternalLink className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </Button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {/* About Me */}
          <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <BookOpen className="w-5 h-5 text-primary" />
                About Me
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                I'm a dedicated frontend developer with a passion for creating
                beautiful, functional, and user-centric web applications. My
                goal is to build innovative solutions that not only meet
                technical requirements but also provide exceptional user
                experiences.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                With expertise in modern JavaScript frameworks, responsive
                design, and performance optimization, I strive to deliver
                high-quality code that scales and maintains excellent user
                engagement.
              </p>
            </CardContent>
          </Card>

          {/* My Goal */}
          <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <Zap className="w-5 h-5 text-primary" />
                My Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                As a frontend developer, my mission is to bridge the gap between
                beautiful design and powerful functionality. I believe in
                creating applications that are not only visually stunning but
                also intuitive and accessible to all users.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                I'm constantly learning and adapting to new technologies,
                ensuring that every project I work on leverages the latest best
                practices and delivers exceptional performance.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Passions */}
        <Card className="border-primary/20 bg-card/50 backdrop-blur-sm mb-12 sm:mb-16">
          <CardHeader className="text-center">
            <CardTitle className="text-xl sm:text-2xl flex items-center justify-center gap-2">
              <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              What Drives Me
            </CardTitle>
            <CardDescription className="text-sm sm:text-base">
              The things that fuel my creativity and passion for development
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {passions.map((passion) => (
                <div
                  key={passion.label}
                  className="group p-4 rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-300 hover:bg-primary/5"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <passion.icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                    <h3 className="font-semibold text-foreground text-sm sm:text-base">
                      {passion.label}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {passion.description}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Skills */}
        <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-xl sm:text-2xl flex items-center justify-center gap-2">
              <Code className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              Technical Skills
            </CardTitle>
            <CardDescription className="text-sm sm:text-base">
              Technologies and tools I work with
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 justify-center">
              {skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="px-2 sm:px-3 py-1 text-xs sm:text-sm font-mono hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ProfileSection;
