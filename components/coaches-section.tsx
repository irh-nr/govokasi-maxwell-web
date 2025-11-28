import { ArrowRight } from "lucide-react";

const coaches = [
  {
    name: "Sarah Johnson",
    title: "VP of Strategy",
    company: "McKinsey & Co",
    image: "/woman-executive-headshot.png",
    description:
      "15+ years in strategy consulting with expertise in organizational transformation",
  },
  {
    name: "Michael Chen",
    title: "Head of Operations",
    company: "Amazon",
    image: "/professional-headshot-man-executive.jpg",
    description:
      "Led cross-functional teams managing $500M+ operational budgets globally",
  },
  {
    name: "Emma Rodriguez",
    title: "Director of Product",
    company: "Google",
    image: "/professional-headshot-woman-tech-leader.jpg",
    description:
      "Pioneered product launches serving millions of users worldwide",
  },
  {
    name: "James Wilson",
    title: "CFO",
    company: "Goldman Sachs",
    image: "/professional-headshot-man-finance.jpg",
    description:
      "Expert in financial strategy and capital markets with proven track record",
  },
];

export default function CoachesSection() {
  return (
    <section id="coaches" className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground mb-4">
            Learn From Industry Leaders
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our coaches are experienced executives from leading corporations
            ready to mentor the next generation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {coaches.map((coach, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4 aspect-square">
                <img
                  src={coach.image || "/placeholder.svg"}
                  alt={coach.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 bg-primary/20 p-4 rounded-lg mb-4 min-h-20 flex items-center">
                <p className="text-sm text-foreground">{coach.description}</p>
              </div>
              <h3 className="text-lg font-semibold text-primary-foreground">
                {coach.name}
              </h3>
              <p className="text-sm text-muted-foreground">{coach.title}</p>
              <p className="text-sm font-medium text-accent">{coach.company}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="inline-flex items-center gap-2 px-8 py-3 border-2 border-primary-foreground text-primary-foreground rounded-full font-medium hover:bg-primary-foreground hover:text-primary transition">
            Meet All Coaches
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
