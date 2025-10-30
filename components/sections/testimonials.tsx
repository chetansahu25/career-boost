"use client"

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Software Engineer at Google",
      content:
        "CareerBoost helped me optimize my resume and I got an interview within a week. The mock interview practice was invaluable!",
      avatar: "👩‍💼",
    },
    {
      name: "Alex Rodriguez",
      role: "Product Manager at Meta",
      content: "The auto-apply feature saved me hours. I went from 0 interviews to 5 offers in just 2 months.",
      avatar: "👨‍💼",
    },
    {
      name: "Priya Patel",
      role: "Data Scientist at Amazon",
      content:
        "The ATS analysis was eye-opening. I made a few changes and suddenly my applications started getting responses.",
      avatar: "👩‍💼",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Success Stories</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of students who landed their dream jobs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="p-8 bg-background border border-border rounded-xl hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <div className="font-bold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
              <p className="text-muted-foreground italic">"{testimonial.content}"</p>
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-500">
                    ★
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
