import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Code,
  Palette,
  Zap,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Projects = () => {
  const navigate = useNavigate();

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A modern e-commerce platform built with React, TypeScript, and Node.js. Features include user authentication, product management, and payment integration.",
      technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Stripe"],
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      github: "https://github.com/henry/ecommerce",
      live: "https://ecommerce-demo.com",
      category: "Full Stack",
    },
    {
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Socket.io",
        "MongoDB",
        "Tailwind CSS",
      ],
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop",
      github: "https://github.com/henry/task-manager",
      live: "https://task-manager-demo.com",
      category: "Web App",
    },
    {
      title: "Portfolio Website",
      description:
        "A responsive portfolio website showcasing my work and skills. Built with modern design principles and optimized for performance.",
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "Vite",
      ],
      image:
        "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop",
      github: "https://github.com/henry/portfolio",
      live: "https://henry-portfolio.com",
      category: "Portfolio",
    },
    {
      title: "Weather Dashboard",
      description:
        "A beautiful weather dashboard with real-time data, interactive charts, and location-based weather forecasts.",
      technologies: [
        "React",
        "Chart.js",
        "OpenWeather API",
        "Geolocation API",
        "CSS Grid",
      ],
      image:
        "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=400&h=300&fit=crop",
      github: "https://github.com/henry/weather-dashboard",
      live: "https://weather-dashboard-demo.com",
      category: "Dashboard",
    },
    {
      title: "Social Media Clone",
      description:
        "A social media platform clone with features like posts, comments, likes, and user profiles. Built for learning purposes.",
      technologies: [
        "React",
        "Firebase",
        "Material-UI",
        "React Router",
        "Context API",
      ],
      image:
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
      github: "https://github.com/henry/social-clone",
      live: "https://social-clone-demo.com",
      category: "Social",
    },
    {
      title: "AI Chat Interface",
      description:
        "An AI-powered chat interface with natural language processing capabilities and a modern, intuitive design.",
      technologies: [
        "React",
        "OpenAI API",
        "TypeScript",
        "Tailwind CSS",
        "WebSocket",
      ],
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop",
      github: "https://github.com/henry/ai-chat",
      live: "https://ai-chat-demo.com",
      category: "AI/ML",
    },
  ];

  const categories = [
    { icon: Code, label: "Full Stack", count: 1 },
    { icon: Palette, label: "Web App", count: 2 },
    { icon: Zap, label: "Portfolio", count: 1 },
    { icon: Code, label: "Dashboard", count: 1 },
    { icon: Palette, label: "Social", count: 1 },
    { icon: Zap, label: "AI/ML", count: 1 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/")}
              className="group"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Button>
            <h1 className="text-2xl font-display font-bold bg-gradient-primary bg-clip-text text-transparent">
              My Projects
            </h1>
            <div className="w-20"></div> {/* Spacer for centering */}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Introduction */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Featured Work
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A collection of projects that showcase my skills in frontend
            development, from simple websites to complex web applications. Each
            project represents a unique challenge and learning opportunity.
          </p>
        </div>

        {/* Category Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {categories.map((category) => (
            <Card
              key={category.label}
              className="text-center border-primary/20 bg-card/50 backdrop-blur-sm"
            >
              <CardContent className="pt-6">
                <category.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium text-foreground">
                  {category.label}
                </p>
                <p className="text-xs text-muted-foreground">
                  {category.count} project{category.count !== 1 ? "s" : ""}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="group border-primary/20 bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-all duration-300 hover:shadow-elegant overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex gap-2">
                    <Button size="sm" variant="secondary" asChild>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                    </Button>
                    <Button size="sm" variant="secondary" asChild>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <Badge variant="outline" className="text-xs">
                    {project.category}
                  </Badge>
                </div>
                <CardDescription className="text-sm leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="text-xs font-mono"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="border-primary/20 bg-card/50 backdrop-blur-sm max-w-2xl mx-auto">
            <CardContent className="pt-8 pb-8">
              <h3 className="text-2xl font-display font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                Let's Work Together
              </h3>
              <p className="text-muted-foreground mb-6">
                Interested in collaborating on a project? I'm always open to new
                opportunities and exciting challenges.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="lg" asChild>
                  <a href="mailto:henry@example.com">Get In Touch</a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => navigate("/")}
                >
                  Back to Home
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Projects;
