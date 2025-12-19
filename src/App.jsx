import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";

const heroStats = [
  { label: "Models Deployed", value: "12+" },
  { label: "End-to-end ML Apps", value: "5+" },
  { label: "Hackathons & Workshops", value: "6" },
];

const projects = [
  {
    title: "Ringworm Detection App",
    description:
      "Designed and trained a TensorFlow CNN that classifies skin imagery with 92% accuracy, then exposed it through a Flask API for real-time use.",
    tech: ["TensorFlow", "Flask", "CI/CD", "OpenCV"],
    impact: "Delivered a reliable dermatology triage helper with reproducible model releases.",
  },
  {
    title: "Stock Price Predictor",
    description:
      "Implemented regression + LSTM ensembles on historical price data to surface actionable forecasts and visualized confidence bands.",
    tech: ["PyTorch", "LSTM", "Pandas", "Matplotlib"],
    impact: "Helped stakeholders compare model families and understand volatility trends.",
  },
  {
    title: "Customer Churn System",
    description:
      "Built a feature-rich classification pipeline with scikit-learn to flag high-risk accounts and communicate business-ready insights.",
    tech: ["Scikit-learn", "Feature Engineering", "SQL", "Seaborn"],
    impact: "Improved churn capture quality with transparent metrics and dashboards.",
  },
];

const achievements = [
  "Workshop on Robotics — EL ROBO",
  "Workshop on Cyber Security — CYFOTOK",
  "Second Prize — Project Idea Presentation",
  "AI/ML Hackathon — Real-time deployment using LLMs & Computer Vision",
];

const skills = {
  Programming: ["Python", "C/C++", "Java", "JavaScript"],
  "ML & DL": ["TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "NLP"],
  "Tools & Ops": ["Flask", "Jupyter", "Git", "Kubernetes", "MLOps"],
  "Data & Viz": ["PostgreSQL", "MySQL", "SQLite", "Matplotlib", "Seaborn"],
  "Soft Skills": ["Teamwork", "Critical Thinking", "Problem Solving", "Time Management"],
};

const experiences = [
  {
    org: "Softronics",
    role: "Data Science Intern",
    duration: "May 2024 — Oct 2024",
    bullets: [
      "Built predictive models with scikit-learn and TensorFlow for forecasting and anomaly detection.",
      "Partnered with senior engineers on data prep, feature engineering, and model evaluation workflows.",
    ],
  },
  {
    org: "Hexcent Pvt Ltd",
    role: "Web Development Intern",
    duration: "Apr 2024 — May 2024",
    bullets: [
      "Developed Django-backed web applications and strengthened backend fundamentals.",
      "Explored deployment practices while collaborating across design and engineering pods.",
    ],
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function SectionCard({ children, delay = 0 }) {
  return (
    <motion.section
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay }}
      className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
    >
      {children}
    </motion.section>
  );
}

function GradientOrb({ className = "" }) {
  return (
    <div
      className={`absolute blur-3xl opacity-40 mix-blend-screen ${className}`}
      aria-hidden
    >
      <div className="size-64 rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500" />
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#04060d] text-white relative overflow-hidden">
      <GradientOrb className="-top-20 -right-10" />
      <GradientOrb className="bottom-0 left-10" />
      <GradientOrb className="top-40 right-1/2" />

      <main className="relative z-10 px-6 py-16 sm:px-10 lg:px-20">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
          <header className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-6">
              <motion.span
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 backdrop-blur"
                animate={{ boxShadow: ["0 0 0 rgba(0,0,0,0)", "0 0 40px rgba(56,189,248,0.45)"] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatType: "mirror" }}
              >
                <Sparkles className="size-4 text-cyan-300" />
                Junior Machine Learning Engineer / Data Scientist
              </motion.span>
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.3em] text-white/50">Sagar Sabu</p>
                  <h1 className="font-semibold text-4xl sm:text-5xl lg:text-6xl tracking-tight">
                    Crafting practical AI that solves real-world problems.
                  </h1>
                </div>
                <p className="text-lg text-white/70 max-w-2xl">
                  I’m a BCA student from Palakkad, Kerala focused on machine learning, deep learning, and generative AI.
                  I love taking models from experimentation to deployment across computer vision, NLP, and data products.
                </p>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-white/50">Email</p>
                    <p className="mt-2 font-medium text-white/90">sagar50oo812@gmail.com</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-white/50">Location</p>
                    <p className="mt-2 font-medium text-white/90">Palakkad, Kerala, India</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-white/50">Education</p>
                    <p className="mt-2 font-medium text-white/90">BCA · Univ. of Calicut · 2025</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-white/50">Gender</p>
                    <p className="mt-2 font-medium text-white/90">Male</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-3 text-base font-medium text-black"
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=sagar50oo812@gmail.com&su=Let's%20Collaborate&body=Hi%20Sagar,"
                  target="_blank"
                  rel="noreferrer"
                >
                  Let’s collaborate
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-base font-medium text-white/80"
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  download
                >
                  Download CV
                </a>
              </div>
            </div>
            <SectionCard delay={0.1}>
              <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="space-y-2">
                    <p className="text-sm uppercase tracking-widest text-white/40">{stat.label}</p>
                    <p className="text-3xl font-semibold">{stat.value}</p>
                  </div>
                ))}
              </div>
            </SectionCard>
          </header>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-10">
            <SectionCard>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold">Highlighted Projects</h2>
                <span className="text-sm text-white/50">2021 — 2025</span>
              </div>
              <div className="space-y-8">
                {projects.map((project, idx) => (
                  <motion.div key={project.title} className="rounded-2xl bg-white/3 p-6" variants={fadeIn}>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-semibold">{project.title}</h3>
                        <span className="text-sm text-white/50">#{idx + 1}</span>
                      </div>
                      <p className="text-white/70">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((chip) => (
                          <span key={chip} className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-wide text-white/60">
                            {chip}
                          </span>
                        ))}
                      </div>
                      <p className="text-sm text-cyan-300/90">{project.impact}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </SectionCard>

            <SectionCard delay={0.1}>
              <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
                <div className="lg:w-2/3">
                  <h2 className="text-2xl font-semibold mb-6">Skills Stack</h2>
                  <div className="grid gap-6 sm:grid-cols-2">
                    {Object.entries(skills).map(([group, items]) => (
                      <div key={group} className="rounded-2xl bg-gradient-to-br from-white/5 to-transparent p-5 border border-white/5">
                        <p className="text-sm uppercase tracking-widest text-white/50">{group}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {items.map((skill) => (
                            <span key={skill} className="rounded-full bg-black/30 px-3 py-1 text-xs text-white/80">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="lg:w-1/3 space-y-4">
                  <h3 className="text-lg font-semibold text-white/90">Achievements</h3>
                  <ul className="space-y-3 text-sm text-white/70">
                    {achievements.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="text-cyan-300">✦</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SectionCard>
          </div>

          <div className="space-y-10">
            <SectionCard>
              <h2 className="text-2xl font-semibold mb-6">Experience</h2>
              <div className="space-y-6">
                {experiences.map((exp) => (
                  <div key={exp.org} className="rounded-2xl bg-white/2 p-6 border border-white/5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-white/50">{exp.duration}</p>
                        <p className="text-lg font-semibold">{exp.org}</p>
                      </div>
                      <p className="text-sm text-white/60">{exp.role}</p>
                    </div>
                    <ul className="mt-4 space-y-2 text-white/70 text-sm">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet}>• {bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard delay={0.15}>
              <h2 className="text-2xl font-semibold mb-4">Let’s build together</h2>
              <p className="text-white/70">
                Available for senior ML / AI roles, technical leadership, or advisory collaborations.
              </p>
              <div className="mt-6 flex flex-col gap-4">
                <a className="inline-flex items-center gap-3 text-white/80" href="mailto:sagar50oo812@gmail.com">
                  <Mail className="size-5 text-cyan-300" /> sagar50oo812@gmail.com
                </a>
                <a className="inline-flex items-center gap-3 text-white/80" href="https://github.com/Saga8000" target="_blank" rel="noreferrer">
                  <Github className="size-5 text-white" /> github.com/Saga8000
                </a>
                <a className="inline-flex items-center gap-3 text-white/80" href="https://linkedin.com/in/sagar-s-647765357" target="_blank" rel="noreferrer">
                  <Linkedin className="size-5 text-sky-400" /> linkedin.com/in/sagar-s-647765357
                </a>
              </div>
            </SectionCard>
          </div>
        </div>
      </main>
    </div>
  );
}
