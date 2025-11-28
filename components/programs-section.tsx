import { Clock, BarChart3, BookOpen } from "lucide-react";

const programs = [
  {
    title: "Foundation Program",
    duration: "8 weeks",
    level: "Beginner",
    description:
      "Master core corporate skills including communication, time management, and professional etiquette",
    icon: BookOpen,
  },
  {
    title: "Advanced Development",
    duration: "12 weeks",
    level: "Intermediate",
    description:
      "Deep dive into strategic thinking, leadership principles, and real-world business challenges",
    icon: BarChart3,
  },
  {
    title: "Executive Accelerator",
    duration: "16 weeks",
    level: "Advanced",
    description:
      "Intensive program with one-on-one mentoring, project simulations, and job placement support",
    icon: Clock,
  },
];

export default function ProgramsSection() {
  return (
    <section id="programs" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground mb-4">
            Our Programs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Flexible, comprehensive programs designed to meet you where you are
            in your career journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-lg p-8 shadow-sm hover:shadow-lg transition duration-300 border border-border"
              >
                <div className="mb-4">
                  <Icon className="w-12 h-12 text-accent" />
                </div>
                <h3 className="text-2xl font-semibold text-primary-foreground mb-2">
                  {program.title}
                </h3>
                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <span className="font-medium">{program.duration}</span>
                  <span>•</span>
                  <span className="px-3 py-1 bg-purple-200 text-primary rounded-full text-xs font-medium">
                    {program.level}
                  </span>
                </div>
                <p className="text-muted-foreground mb-6">
                  {program.description}
                </p>
                <button className="text-secondary-foreground font-medium text-sm hover:gap-2 inline-flex items-center gap-1 transition">
                  See Program Details →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
