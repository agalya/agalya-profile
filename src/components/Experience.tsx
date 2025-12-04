import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    period: "May 2025 - Current",
    role: "Observability Specialist",
    designation: "Software Development Lead - Observability",
    company: "OneMind Services",
    location: "Remote",
    highlights: [
      "Designed and deployed 10+ production-grade Grafana dashboards improving network observability for 5+ engineering and NOC teams",
      "Implemented Cribl collectors and pipelines processing 10K+ metrics/sec, strengthening real-time visibility",
      "Integrated Redis as high-speed caching layer, improving data retrieval latency by >50%",
      "Developed standalone Python-based collector using Redis and VictoriaMetrics for Juniper device metrics",
      "Reduced troubleshooting time through enhanced cross-platform traceability and navigation efficiency"
    ]
  },
  {
    period: "February 2024 - April 2025",
    role: "Observability Specialist",
    designation: "Senior Specialist",
    company: "Credera",
    location: "Chennai",
    highlights: [
      "Integrated OpenTelemetry across 10+ Java microservices and Python Flask applications",
      "Improved application performance by resolving over 85% of bottlenecks",
      "Reduced system downtime by 30% and boosted overall efficiency by 25%",
      "Cut troubleshooting time by an average of 15 hours per week",
      "Led POC evaluations for Elastic Cloud and Splunk Observability Cloud"
    ]
  },
  {
    period: "June 2020 - February 2024",
    role: "Product Development Lead",
    designation: "Assistant Consultant",
    company: "TCS (Digitate)",
    location: "Chennai",
    highlights: [
      "Developed observability product focusing on 30+ different technologies across enterprise layers",
      "Led major version release of product 'Observe' with 8 unique features in metrics observability",
      "Launched customized alert framework with 100+ actionable notifications",
      "Optimized and integrated 5 Open Source Components: Metricbeat, Logstash, fluentd, Apache Solr, and Grafana",
      "Reduced operational costs through improved response times and decreased manual intervention"
    ]
  },
  {
    period: "June 2018 - June 2020",
    role: "Product Developer",
    designation: "IT Analyst",
    company: "TCS",
    location: "Chennai",
    highlights: [
      "Engineered full-stack product creating simulated virtual environments",
      "Reduced event load generation time by 70% and costs by 60%",
      "Minimized system downtime by 30%, achieving 99.5% system uptime",
      "Designed RESTful APIs improving test efficiency by 45%",
      "Created automation utilities saving 15 hours of manual work per week"
    ]
  }
];

const Experience = () => {
  return (
    <section className="py-8 w-full">
      <div className="w-full max-w-full">
        <div className="space-y-8 animate-slide-up">
          <div className="text-center space-y-4 pt-4 px-4 sm:px-6">
            <h2 className="text-4xl sm:text-5xl font-display font-bold">
              Work <span className="text-primary">Experience</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className={`relative flex ${index % 2 === 0 ? 'lg:justify-start' : 'lg:justify-end'}`}>
                  <div className="w-full lg:w-1/2">
                    {/* Timeline dot */}
                    <div className="hidden lg:block absolute left-1/2 top-8 w-4 h-4 bg-primary rounded-full -translate-x-1/2 shadow-glow z-10"></div>
                    
                    <Card className={`p-6 sm:p-8 bg-card border-primary/20 shadow-card hover:border-primary/40 hover:shadow-glow transition-smooth ${index % 2 === 0 ? 'lg:mr-8' : 'lg:ml-8'}`}>
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-primary">
                            <Briefcase className="h-5 w-5" />
                            <h3 className="text-xl sm:text-2xl font-display font-bold">{exp.role}</h3>
                          </div>
                          <p className="text-lg font-semibold text-foreground">{exp.designation}</p>
                          <p className="text-muted-foreground">{exp.company} • {exp.location}</p>
                        </div>
                        <Badge variant="outline" className="border-primary text-primary bg-primary/10">
                          <Calendar className="mr-1 h-3 w-3" />
                          {exp.period}
                        </Badge>
                      </div>

                      <ul className="space-y-2 text-muted-foreground">
                        {exp.highlights.map((highlight, i) => (
                          <li key={i} className="flex gap-3">
                            <span className="text-primary mt-1.5">▹</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
