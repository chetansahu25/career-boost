"use client"

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-6">
              <span className="text-sm font-medium text-primary">🚀 Land Your Dream Job</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-balance">
              Your AI-Powered Career Companion
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Ace your job search with intelligent resume analysis, mock interviews, and automated applications. Get
              hired faster with CareerBoost.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity">
                Start Free Trial
              </button>
              <button className="px-8 py-3 border border-border rounded-full font-medium hover:bg-muted transition-colors">
                Watch Demo
              </button>
            </div>
            <div className="mt-12 flex items-center gap-8 text-sm">
              <div>
                <div className="font-bold text-2xl">10K+</div>
                <div className="text-muted-foreground">Students Hired</div>
              </div>
              <div>
                <div className="font-bold text-2xl">95%</div>
                <div className="text-muted-foreground">Success Rate</div>
              </div>
              <div>
                <div className="font-bold text-2xl">50+</div>
                <div className="text-muted-foreground">Companies</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="animate-slide-in-right hidden md:block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl">hello</div>
              <div className="relative bg-card border border-border rounded-2xl backdrop-blur-sm">
                <img src="/heroImage.png" alt="Hero Image" className="bg-cover rounded-lg"/>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
