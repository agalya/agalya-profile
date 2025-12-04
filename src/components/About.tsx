import { Card } from "@/components/ui/card";

const About = () => {
  return (
    <section className="py-6 w-full">
      <div className="w-full max-w-full">
        <div className="space-y-8 animate-slide-up">
          <div className="text-center space-y-4 pt-4 px-4 sm:px-6">
            <h2 className="text-4xl sm:text-5xl font-display font-bold">
              About <span className="text-primary">Me</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>

          <Card className="p-8 sm:p-12 bg-card border-primary/20 shadow-card hover:border-primary/40 transition-smooth">
            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                I'm an <span className="text-foreground font-semibold">Observability Specialist</span> with over <span className="text-primary font-semibold">9 years of experience</span> in building and optimizing observability solutions across microservices architectures and complex network infrastructures.
              </p>
              <p>
                I have proven expertise in observability product development and solutioning using a blend of open-source tools like <span className="text-primary">OpenTelemetry, Fluent Bit, Prometheus, and Grafana</span>, alongside commercial platforms like <span className="text-primary">Cribl</span>.
              </p>
              <p>
                Currently at <span className="text-foreground font-semibold">OneMind Services</span>, I work with McDonald's as my client, designing production-grade Grafana dashboards and implementing Cribl collectors that process <span className="text-primary font-semibold">10K+ metrics/sec</span>. My work has significantly improved system observability, reduced troubleshooting time by <span className="text-primary font-semibold">15 hours per week</span>, and enhanced operational resilience.
              </p>
              <p>
                I'm passionate about delivering <span className="text-primary">cost-efficient, high-performance observability platforms</span> that accelerate troubleshooting and enable deep visibility into application behavior, network devices, and routing paths.
              </p>
            </div>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <Card className="p-6 text-center bg-card border-primary/20 hover:border-primary/40 hover:shadow-glow transition-smooth">
              <div className="text-4xl font-bold text-primary mb-2">9+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </Card>
            <Card className="p-6 text-center bg-card border-primary/20 hover:border-primary/40 hover:shadow-glow transition-smooth">
              <div className="text-4xl font-bold text-primary mb-2">30+</div>
              <div className="text-muted-foreground">Technologies</div>
            </Card>
            <Card className="p-6 text-center bg-card border-primary/20 hover:border-primary/40 hover:shadow-glow transition-smooth">
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <div className="text-muted-foreground">Metrics/sec</div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
