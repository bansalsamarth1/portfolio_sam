import { Container } from "@/components/ui/Container"
import { Section } from "@/components/ui/Section"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import Link from "next/link"
import { ArrowRight, ChevronRight } from "lucide-react"

import { siteConfig } from "@/content/site"
import { projects } from "@/content/projects"
import { experience } from "@/content/experience"
import { skills } from "@/content/skills"

export default function Home() {
  const flagshipProjects = projects.filter(p => p.featured)
  const dataProjects = projects.filter(p => p.categories.includes("data"))

  return (
    <>
      {/* Hero Section */}
      <Section id="hero" className="pt-32 md:pt-48 pb-20 border-b border-border/40 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-3xl pointer-events-none -z-10" />
        
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-4 max-w-4xl">
            <p className="font-mono text-sm tracking-wider text-accent uppercase">
              {siteConfig.name.toUpperCase()} / {siteConfig.publicRole.toUpperCase()}
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-foreground balance">
              Engineering systems that<br className="hidden md:block" /> think, scale, and survive failure.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl balance mt-2">
              I build distributed platforms, AI automation workflows, backend infrastructure, and data products.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-4">
            <Button size="lg" asChild>
              <a href="#work">
                Explore Systems <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/resume">View Résumé</Link>
            </Button>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-4 mt-12 pt-8 border-t border-border/40 font-mono text-sm text-subtle-foreground">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-signal"></span>
              {siteConfig.location}
            </div>
            <div>250+ DSA problems</div>
            <div>Department Rank 7</div>
          </div>
        </Container>
      </Section>

      {/* Proof Strip */}
      <div className="border-b border-border/40 bg-surface-1 py-6 overflow-hidden">
        <Container>
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-x-8 gap-y-4 text-sm font-mono text-muted-foreground whitespace-nowrap">
            <span>DTU</span>
            <span className="hidden sm:inline">•</span>
            <span>Department Rank 7</span>
            <span className="hidden sm:inline">•</span>
            <span>9.13/10 CGPA</span>
            <span className="hidden sm:inline">•</span>
            <span>Top 1.4% of 40,000 applicants</span>
            <span className="hidden sm:inline">•</span>
            <span>AlgoUniversity Hall of Fame</span>
          </div>
        </Container>
      </div>

      {/* Selected Systems */}
      <Section id="work" className="border-b border-border/40">
        <Container className="flex flex-col gap-16">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Selected Systems</h2>
            <p className="text-muted-foreground">Core platforms and infrastructure.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {flagshipProjects.map((project, i) => (
              <div key={project.slug} className="group relative flex flex-col gap-6 border border-border bg-surface-1 p-6 md:p-8 rounded-lg transition-colors hover:border-border-strong">
                <div className="flex justify-between items-start gap-4">
                  <span className="font-mono text-sm text-accent">0{i + 1}</span>
                  <div className="flex flex-wrap justify-end gap-2">
                    {project.categories.map(cat => (
                      <Badge key={cat} variant="secondary" className="font-mono text-xs uppercase">{cat}</Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex flex-col gap-2 flex-1">
                  <p className="font-mono text-sm text-muted-foreground uppercase tracking-wider">{project.eyebrow}</p>
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <p className="text-muted-foreground mt-2 flex-1">{project.problem}</p>
                  <p className="text-sm font-medium mt-2 pb-4">{project.engineeringChallenge}</p>
                </div>
                
                <div className="pt-6 border-t border-border/40 flex items-center justify-between">
                  <Link href={`/work/${project.slug}`} className="inline-flex items-center text-sm font-medium hover:text-accent transition-colors">
                    View Case Study <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Client Engineering */}
      <Section id="client" className="border-b border-border/40 bg-surface-1/50">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Client Engineering</h2>
            <p className="text-muted-foreground">AI Policy OCR — Document Processing and Report Automation</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="flex flex-col gap-6 text-muted-foreground">
              <p>Manual policy processing is slow. Reliable OCR field extraction changes the equation.</p>
              <ul className="space-y-4 font-mono text-sm">
                <li className="flex gap-4"><span className="text-accent">01</span> Client problem analysis</li>
                <li className="flex gap-4"><span className="text-accent">02</span> Upload-to-report workflow</li>
                <li className="flex gap-4"><span className="text-accent">03</span> Structured fields extracted</li>
                <li className="flex gap-4"><span className="text-accent">04</span> Validation step</li>
                <li className="flex gap-4"><span className="text-accent">05</span> Standardized report generation</li>
              </ul>
            </div>
            <div className="border border-border bg-surface-2 p-8 rounded-lg flex items-center justify-center min-h-[300px]">
              <span className="font-mono text-sm text-subtle-foreground tracking-wider uppercase border border-border-strong px-4 py-2 rounded">
                Interactive Product Simulation
              </span>
            </div>
          </div>
        </Container>
      </Section>

      {/* Data Engineering Lab */}
      <Section id="data" className="border-b border-border/40">
        <Container className="flex flex-col gap-16">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Data Engineering Lab</h2>
            <p className="text-muted-foreground">Pipelines and Warehouses</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {dataProjects.map((project) => (
              <div key={project.slug} className="flex flex-col gap-6 border-l-2 border-border pl-6 py-2">
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="text-muted-foreground">{project.problem} {project.engineeringChallenge}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.technologies.map(tech => (
                    <Badge key={tech} variant="outline" className="font-mono text-xs">{tech}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Experience Log */}
      <Section id="experience" className="border-b border-border/40 bg-surface-1/50">
        <Container className="flex flex-col gap-16">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Experience Log</h2>
            <p className="text-muted-foreground">Execution history</p>
          </div>
          
          <div className="flex flex-col border-l border-border/40 ml-4 md:ml-0 md:border-none space-y-12">
            {experience.map((job, i) => (
              <div key={i} className="relative pl-8 md:pl-0 md:grid md:grid-cols-[1fr_3fr] gap-8 items-baseline">
                {/* Timeline dot mobile */}
                <div className="md:hidden absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-accent" />
                
                <div className="flex flex-col gap-1 mb-4 md:mb-0">
                  <h3 className="text-xl font-bold">{job.company}</h3>
                  <p className="text-muted-foreground font-mono text-sm">{job.role}</p>
                  {'dates' in job && <p className="text-subtle-foreground font-mono text-xs mt-1">{job.dates}</p>}
                </div>
                <div className="flex flex-col gap-3">
                  <ul className="space-y-3 text-muted-foreground list-disc list-outside ml-4 md:ml-0">
                    {job.themes.slice(0, 4).map((theme, j) => (
                      <li key={j}>{theme}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Capability Constellation */}
      <Section id="capabilities" className="border-b border-border/40">
        <Container className="flex flex-col gap-16">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Capability Constellation</h2>
            <p className="text-muted-foreground">Technical toolkit</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="flex flex-col gap-4">
                <h3 className="font-mono text-sm uppercase tracking-wider text-accent border-b border-border/40 pb-2">
                  {category.replace(/([A-Z])/g, ' $1').trim()}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {items.map(skill => (
                    <li key={skill}>
                      <Badge variant="secondary" className="font-medium hover:bg-surface-3 transition-colors">{skill}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* About & Contact */}
      <Section id="about" className="bg-surface-1">
        <Container className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Engineering Philosophy</h2>
            </div>
            <div className="text-lg text-muted-foreground flex flex-col gap-6 max-w-xl">
              <p>
                I approach software as a series of resilient systems. Code should be legible, architecture should be deliberate, and failures should be expected and mitigated.
              </p>
              <p>
                Whether designing real-time fraud detection engines or standardizing unstructured policy data with AI, my goal is always clarity before spectacle.
              </p>
            </div>
          </div>
          
          <div id="contact" className="flex flex-col gap-8 justify-center border border-border p-8 md:p-12 rounded-lg bg-background">
            <h3 className="text-2xl font-bold">Initiate Connection</h3>
            <p className="text-muted-foreground">
              Available for software engineering roles focusing on backend infrastructure, distributed systems, and data platforms.
            </p>
            <div className="flex mt-4">
              <Button size="lg" asChild className="w-full sm:w-auto">
                <a href={`mailto:${siteConfig.email}`}>
                  Contact <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
