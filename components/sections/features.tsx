"use client"

export default function Features() {
  const features = [
    {
      icon: "📄",
      title: "Resume ATS Analysis",
      description:
        "Get detailed feedback on how your resume performs against Applicant Tracking Systems. Optimize keywords and formatting for maximum visibility.",
    },
    {
      icon: "🎯",
      title: "Mock Interviews",
      description:
        "Practice with AI-powered mock interviews. Get real-time feedback on your answers, body language, and communication skills.",
    },
    {
      icon: "🔍",
      title: "Job Scraper",
      description:
        "Discover thousands of job opportunities from top companies. Filter by role, location, salary, and more.",
    },
    {
      icon: "⚡",
      title: "Auto Apply",
      description:
        "Apply to multiple jobs with one click. Our system customizes your application for each position automatically.",
    },
    {
      icon: "📊",
      title: "Performance Analytics",
      description: "Track your application success rate, interview performance, and get personalized recommendations.",
    },
    {
      icon: "🤝",
      title: "Mentor Network",
      description:
        "Connect with industry professionals and get guidance from people who have landed jobs at your target companies.",
    },
  ]

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Powerful Features</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to land your dream job in one platform
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="p-8 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="text-4xl mb-4 transition-transform">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
