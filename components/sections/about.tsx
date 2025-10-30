"use client"

export default function About() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">What is CareerBoost?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            CareerBoost is an intelligent platform designed to help students and job seekers land their dream jobs. We
            combine AI technology with real-world job market insights to give you the competitive edge you need.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "AI-Powered Analysis",
              description:
                "Our AI analyzes your resume against job descriptions and ATS systems to ensure you get noticed.",
            },
            {
              title: "Real Interview Practice",
              description: "Practice with AI-powered mock interviews that simulate real company interview scenarios.",
            },
            {
              title: "Automated Applications",
              description: "Apply to hundreds of jobs automatically with optimized applications tailored to each role.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-background border border-border rounded-xl hover:border-primary/50 transition-colors"
            >
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
