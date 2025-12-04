import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Cloud, Code, Database, Server, Settings } from "lucide-react";

const skillCategories = [
  {
    category: "Observability Tools",
    icon: Activity,
    skills: ["Cribl", "OpenTelemetry", "Tempo", "Loki", "Prometheus", "Elastic Cloud", "Splunk Observability", "Logic Monitor"]
  },
  {
    category: "Programming",
    icon: Code,
    skills: ["Python", "Java", "Bash", "PowerShell"]
  },
  {
    category: "Cloud & Infrastructure",
    icon: Cloud,
    skills: ["AWS", "Azure", "CloudWatch", "Docker", "Kubernetes"]
  },
  {
    category: "Databases",
    icon: Database,
    skills: ["Redis", "PostgreSQL", "MSSQL", "Elastic Cloud", "Victoria DB"]
  },
  {
    category: "Data Collection",
    icon: Server,
    skills: ["Metricbeat", "Filebeat", "Logstash", "Fluentd", "Fluent Bit"]
  },
  {
    category: "DevOps & Tools",
    icon: Settings,
    skills: ["Jenkins", "Git", "Bitbucket", "Gradle", "Maven", "SonarQube", "Grafana", "Postman"]
  }
];

const Skills = () => {
  return (
    <section className="py-8 w-full">
      <div className="w-full max-w-full">
        <div className="space-y-8 animate-slide-up">
          <div className="text-center space-y-4 pt-4 px-4 sm:px-6">
            <h2 className="text-4xl sm:text-5xl font-display font-bold">
              Technical <span className="text-primary">Skills</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive expertise across the observability stack, from data collection to visualization
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card 
                  key={index} 
                  className="p-6 bg-card border-primary/20 shadow-card hover:border-primary/40 hover:shadow-glow transition-smooth group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-display font-bold">{category.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, i) => (
                        <Badge 
                          key={i} 
                          variant="secondary"
                          className="bg-secondary hover:bg-primary/20 hover:text-primary transition-smooth"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
