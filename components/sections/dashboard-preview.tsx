"use client"

export default function DashboardPreview() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Your Dashboard</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Track everything in one beautiful, intuitive dashboard
          </p>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl"></div>
          <div className="relative bg-card border border-border rounded-2xl overflow-hidden backdrop-blur-sm">
            {/* Dashboard Header */}
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Dashboard</h3>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="p-8">
              <div className="grid md:grid-cols-4 gap-4 mb-8">
                {[
                  { label: "Applications", value: "24", color: "from-primary" },
                  { label: "Interviews", value: "8", color: "from-accent" },
                  { label: "Offers", value: "2", color: "from-secondary" },
                  { label: "Success Rate", value: "85%", color: "from-primary" },
                ].map((stat, i) => (
                  <div key={i} className={`bg-gradient-to-br ${stat.color} to-transparent/10 rounded-lg p-4`}>
                    <div className="text-sm text-muted-foreground mb-2">{stat.label}</div>
                    <div className="text-3xl font-bold">{stat.value}</div>
                  </div>
                ))}
              </div>

              {/* Recent Applications */}
              <div>
                <h4 className="font-bold mb-4">Recent Applications</h4>
                <div className="space-y-3">
                  {[
                    { company: "Tech Corp", role: "Senior Developer", status: "Interview" },
                    { company: "StartUp Inc", role: "Full Stack Engineer", status: "Applied" },
                    { company: "Big Tech", role: "Product Manager", status: "Rejected" },
                  ].map((app, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center p-3 bg-background rounded-lg border border-border"
                    >
                      <div>
                        <div className="font-medium">{app.company}</div>
                        <div className="text-sm text-muted-foreground">{app.role}</div>
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          app.status === "Interview"
                            ? "bg-primary/20 text-primary"
                            : app.status === "Applied"
                              ? "bg-accent/20 text-accent"
                              : "bg-destructive/20 text-destructive"
                        }`}
                      >
                        {app.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
