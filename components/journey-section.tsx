const steps = [
  {
    number: 1,
    title: "Register",
    description: "Sign up and complete your profile",
  },
  {
    number: 2,
    title: "Assessment",
    description: "Initial assessment of skills and goals",
  },
  {
    number: 3,
    title: "Coaching & Mentoring",
    description: "One-on-one sessions with industry experts",
  },
  {
    number: 4,
    title: "Real-Project Simulation",
    description: "Apply knowledge to realistic business scenarios",
  },
  {
    number: 5,
    title: "Job Placement",
    description: "Corporate networking and placement support",
  },
];

export default function JourneySection() {
  return (
    <section id="journey" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground mb-4">
            Your Journey With Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A structured path to transform your career through expert guidance
            and practical experience
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Desktop Timeline */}
          <div className="hidden md:block">
            <div className="flex items-center justify-between mb-12">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center relative z-10 flex-1"
                >
                  <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-serif text-2xl font-bold mb-4">
                    {step.number}
                  </div>
                  <div className="text-center flex flex-col items-center">
                    <h3 className="font-semibold text-lg text-secondary-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-40">
                      {step.description}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="absolute -right-1/2 top-8 w-full h-1 bg-gradient-to-r from-primary/50 to-transparent" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="md:hidden space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-serif font-bold">
                    {step.number}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-1 h-16 bg-primary/30 mt-2" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-primary mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
