"use client"

import { useState } from "react"

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: "How does the ATS analysis work?",
      answer:
        "Our AI scans your resume against thousands of job descriptions and ATS systems to identify missing keywords, formatting issues, and optimization opportunities. You get a detailed report with actionable recommendations.",
    },
    {
      question: "Can I really apply to jobs automatically?",
      answer:
        "Yes! Our Auto Apply feature customizes your application for each job based on the job description. You can set preferences for job type, location, and salary, and we handle the rest.",
    },
    {
      question: "How accurate are the mock interviews?",
      answer:
        "Our mock interviews are powered by advanced AI that simulates real interview scenarios. We evaluate your answers, communication skills, and provide detailed feedback just like a real interviewer would.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Absolutely. We use enterprise-grade encryption and comply with all data protection regulations. Your resume and personal information are never shared with third parties.",
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer:
        "Yes, you can cancel your subscription at any time with no penalties. Your data will be available for download for 30 days after cancellation.",
    },
  ]

  return (
    <section id="faqs" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">Have questions? We have answers</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-4 flex justify-between items-center hover:bg-muted/50 transition-colors text-left"
              >
                <span className="font-medium">{faq.question}</span>
                <span className={`transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`}>▼</span>
              </button>

              {openIndex === i && (
                <div className="px-6 py-4 bg-background border-t border-border text-muted-foreground">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
