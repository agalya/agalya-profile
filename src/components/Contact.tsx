import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Download, Linkedin } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-8 w-full">
      <div className="w-full max-w-full">
        <div className="space-y-8 animate-slide-up">
          <div className="text-center space-y-4 pt-4 px-4 sm:px-6">
            <h2 className="text-4xl sm:text-5xl font-display font-bold">
              Get In <span className="text-primary">Touch</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              I'm always open to discussing new opportunities, collaborations, or just having a conversation about observability and monitoring solutions.
            </p>
          </div>

          <Card className="p-8 sm:p-12 bg-card border-primary/20 shadow-card">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-display font-bold mb-6">Contact Information</h3>
                
                <a 
                  href="mailto:agalya.k10@outlook.com"
                  className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-primary/10 transition-smooth group"
                >
                  <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <p className="font-medium group-hover:text-primary transition-smooth">agalya.k10@outlook.com</p>
                  </div>
                </a>

                <a 
                  href="https://wa.me/917708944004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-primary/10 transition-smooth group"
                >
                  <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Phone</p>
                    <p className="font-medium group-hover:text-primary transition-smooth">+91 7708944004</p>
                  </div>
                </a>

                <a 
                  href="https://www.linkedin.com/in/agalya-kandasamy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-primary/10 transition-smooth group"
                >
                  <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth">
                    <svg
                      className="h-5 w-5 text-primary group-hover:text-[#0a66c2] transition-colors"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">LinkedIn</p>
                    <p className="font-medium group-hover:text-primary transition-smooth">Agalya K</p>
                  </div>
                </a>
                
                <div className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Location</p>
                    <p className="font-medium">Chennai, Tamil Nadu, India</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-display font-bold mb-6">Professional Summary</h3>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    <span className="text-primary font-semibold">9+ years</span> of experience in observability and monitoring solutions
                  </p>
                  <p>
                    Currently working as <span className="text-foreground font-semibold">Software Development Lead - Observability</span> at OneMind Services
                  </p>
                  <p>
                    Master's degree in <span className="text-foreground font-semibold">Data Science & Engineering</span> from BITS Pilani
                  </p>
                  <p>
                    Specialized in OpenTelemetry, Prometheus, Grafana, Cribl, and cloud-native observability platforms
                  </p>
                </div>

                <Button 
                  size="lg"
                  className="w-full gradient-primary text-primary-foreground hover:opacity-90 transition-smooth shadow-lg"
                  onClick={() => window.location.href = 'mailto:agalya.k10@outlook.com'}
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Send Email
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;