import { Card } from "@/components/ui/card";
import { GraduationCap, Award } from "lucide-react";

const education = [
  {
    degree: "M.Tech Data Science and Engineering",
    institution: "BITS Pilani",
    program: "Work Integrated Learning Program",
    year: "April 2022",
    grade: "7.52 CGPA"
  },
  {
    degree: "B.Tech Computer Science",
    institution: "Sastra University",
    location: "Thanjavur, Tamil Nadu",
    year: "May 2016",
    grade: "7.30 CGPA"
  },
  {
    degree: "Higher Secondary School",
    institution: "S.B.I.O.A. Hr. Sec. School",
    location: "Trichy, Tamil Nadu",
    year: "April 2012",
    grade: "93.58%"
  },
    {
    degree: "Secondary School",
    institution: "S.B.I.O.A. Hr. Sec. School",
    location: "Trichy, Tamil Nadu",
    year: "April 2010",
    grade: "93.60%"
  }
];

const Education = () => {
  return (
    <section className="py-8 w-full">
      <div className="w-full max-w-full">
        <div className="space-y-8 animate-slide-up">
          <div className="text-center space-y-4 pt-4 px-4 sm:px-6">
            <h2 className="text-4xl sm:text-5xl font-display font-bold">
              Education & <span className="text-primary">Qualifications</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {education.map((edu, index) => (
              <Card 
                key={index}
                className="p-6 bg-card border-primary/20 shadow-card hover:border-primary/40 hover:shadow-glow transition-smooth group"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth">
                      <GraduationCap className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex items-center gap-1 text-primary">
                      <Award className="h-4 w-4" />
                      <span className="text-sm font-semibold">{edu.grade}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-lg font-display font-bold leading-tight">
                      {edu.degree}
                    </h3>
                    <p className="text-muted-foreground">{edu.institution}</p>
                    {edu.program && (
                      <p className="text-sm text-muted-foreground italic">{edu.program}</p>
                    )}
                    {edu.location && (
                      <p className="text-sm text-muted-foreground">{edu.location}</p>
                    )}
                    <p className="text-sm text-primary font-medium">{edu.year}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
