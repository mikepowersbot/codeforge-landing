'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const terminalLines = [
  "> initializing CodeForge neuro-sync...",
  " ✓ Neural pathways online",
  " ✓ Code consciousness: ACTIVE",
  " ✓ Predictive models calibrated",
  "> loading autonomous agents...",
  " ✓ ReviewBot: ready",
  " ✓ DeployBot: ready",
  " ✓ RefactorBot: ready",
  "> system status: OPERATIONAL",
  "> ready for deployment.",
];

export default function Home() {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    if (currentLine < terminalLines.length) {
      const timer = setTimeout(() => {
        setDisplayedLines(prev => [...prev, terminalLines[currentLine]]);
        setCurrentLine(prev => prev + 1);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [currentLine]);

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);
    return () => clearInterval(cursorTimer);
  }, []);

  const features = [
    {
      title: "Autonomous Code Review",
      description: "BOT_REVIEW_ENGINE_v4.2",
      detail: "AI agents that review pull requests with the precision of a senior staff engineer, catching bugs, security issues, and style violations before they merge.",
      icon: "●"
    },
    {
      title: "Predictive Autocomplete",
      description: "NEXT_TOKEN_PREDICTION",
      detail: "Not just snippets. Full function predictions that understand your architecture, coding patterns, and business logic.",
      icon: "◈"
    },
    {
      title: "Zero-Config Deployment",
      description: "AUTO_DEPLOY_PROTOCOL",
      detail: "From commit to production in 3 minutes. Infrastructure-as-code generated on-the-fly with your preferences baked in.",
      icon: "▲"
    },
    {
      title: "Refactor Intelligence",
      description: "LEGACY_CODE_TRANSLATOR",
      detail: "Transform legacy codebases into modern architecture automatically. Keep behavior, upgrade everything else.",
      icon: "◆"
    },
    {
      title: "Security Scan Engine",
      description: "VULNERABILITY_DETECTION",
      detail: "Static analysis that knows supply chain risks, OWASP Top 10, and your custom security policies.",
      icon: "⚠"
    },
    {
      title: "Test Generation",
      description: "TEST_SYNTHESIS_CORE",
      detail: "Generate comprehensive unit, integration, and E2E tests. 100% coverage isn't a goal—it's the default.",
      icon: "✓"
    }
  ];

  const testimonials = [
    {
      quote: "We reduced our code review time from 8 hours to 45 minutes. CodeForge doesn't just assist—it autopilots.",
      author: "Kenji Tanaka",
      role: "VP Engineering, Nexus Dynamics",
      metric: "6x faster reviews"
    },
    {
      quote: "The refactor engine converted our 15-year-old Java monolith to Kotlin microservices without a single production incident.",
      author: "Miriam Chen",
      role: "CTO, Ascend FinTech",
      metric: "2M lines migrated"
    },
    {
      quote: "Our junior developers ship production code on day one. The AI tutor mode is like having Dijkstra as a pair programmer.",
      author: "David Nunez",
      role: "Engineering Lead, Orbital Labs",
      metric: "73% less onboarding time"
    }
  ];

  return (
    <div className="min-h-screen bg-background relative">
      {/* Scanline effect overlay */}
      <div className="fixed inset-0 scanlines z-0 pointer-events-none"></div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/30">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-primary font-mono text-xl font-bold tracking-tight">CODE</span>
            <span className="text-secondary font-mono text-xl font-bold tracking-tight">FORGE</span>
            <span className="text-xs text-muted-foreground font-mono ml-2">v2.077</span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-mono text-sm">
            <a href="#features" className="text-foreground/70 hover:text-primary transition-colors">FEATURES</a>
            <a href="#testimonials" className="text-foreground/70 hover:text-primary transition-colors">EVIDENCE</a>
            <a href="#pricing" className="text-foreground/70 hover:text-primary transition-colors">ACCESS_LEVELS</a>
          </div>
          <Button variant="terminal" size="sm" className="font-mono">INITIATE_DEMO</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-mono">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                  <span>SYSTEM ONLINE</span>
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-none tracking-tight">
                  <span className="text-foreground">WHERE CODE</span>
                  <br />
                  <span className="text-primary glow-green">BECOMES</span>
                  <br />
                  <span className="text-secondary glow-cyan">AUTONOMOUS</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                  CodeForge is not another Copilot clone. It&apos;s an AI-native development platform where autonomous agents write, review, and deploy code with minimal human intervention.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="font-mono text-base px-8 glow-green" asChild>
                  <a href="#demo">REQUEST_BETA_ACCESS</a>
                </Button>
                <Button variant="terminal" size="lg" className="font-mono text-base px-8" asChild>
                  <a href="#docs">READ_TECH_SPECS</a>
                </Button>
              </div>

              <div className="flex items-center gap-6 text-sm text-muted-foreground font-mono pt-4 border-t border-border/30">
                <div className="flex items-center gap-2">
                  <span className="text-primary">◈</span>
                  <span>5000+ commits/month</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-secondary">◈</span>
                  <span>Zero downtime SLA</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-accent">◈</span>
                  <span>Self-hostable</span>
                </div>
              </div>
            </div>

            {/* Terminal Window */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-secondary/10 to-accent/20 blur-xl"></div>
              <div className="relative bg-card border border-border/50 rounded-lg p-1 font-mono text-sm shadow-2xl">
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-4 py-2 border-b border-border/30 bg-muted/30">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-destructive"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                    <span className="ml-3 text-xs text-muted-foreground">codeforge-cli — bash</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground text-xs">
                    <span>zsh</span>
                    <span>|</span>
                    <span>85% CPU</span>
                  </div>
                </div>

                {/* Terminal Body */}
                <div className="p-4 h-[400px] overflow-hidden flex flex-col justify-end">
                  <div className="space-y-1 font-mono text-xs md:text-sm">
                    {displayedLines.map((line, index) => (
                      <div key={index} className={cn(
                        "text-foreground/90",
                        line.includes("✓") && "text-primary",
                        line.includes(">") && "text-secondary"
                      )}>
                        {line}
                      </div>
                    ))}
                    <div className="flex items-center gap-2">
                      <span className="text-primary">{showCursor ? "█" : " "}</span>
                      <span className="text-foreground/50">
                        {currentLine >= terminalLines.length ? "awaiting next command..." : "processing..."}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Terminal Footer Glow */}
                <div className="h-1 bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0"></div>
              </div>

              {/* Floating status indicators */}
              <div className="absolute -bottom-6 -left-6 bg-card border border-border/50 p-3 rounded-lg shadow-lg">
                <div className="font-mono text-xs space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                    <span className="text-muted-foreground">AGENTS:</span>
                    <span className="text-primary">142 ACTIVE</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                    <span className="text-muted-foreground">QUEUE:</span>
                    <span className="text-secondary">3,842 TASKS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              <span className="text-foreground">MODULE_</span>
              <span className="text-primary">CAPABILITIES</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-mono text-sm">
              Each autonomous agent specializes in a specific development workflow. They operate in parallel, orchestrated by our central intelligence engine.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="text-primary text-2xl">{feature.icon}</div>
                    <div className="font-mono text-xs text-muted-foreground">0{index + 1}</div>
                  </div>
                  <CardTitle className="mt-3">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/70 leading-relaxed font-mono">
                    {feature.detail}
                  </p>
                  <div className="mt-4 pt-4 border-t border-border/20">
                    <Button variant="terminal" size="sm" className="font-mono text-xs w-full">
                      INITIALIZE_MODULE →
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-6 relative z-10 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              <span className="text-foreground">DEPLOYMENT_</span>
              <span className="text-secondary">PROOF</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-mono text-sm">
              Companies that have already integrated CodeForge into their development lifecycle.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card/50 border-border/30">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="text-primary font-mono text-xs leading-relaxed">
                      &quot;{testimonial.quote}&quot;
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-border/20">
                      <div>
                        <div className="font-semibold text-foreground font-mono">{testimonial.author}</div>
                        <div className="text-xs text-muted-foreground font-mono">{testimonial.role}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-secondary font-bold font-mono">{testimonial.metric}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative">
            {/* Corner brackets */}
            <div className="absolute -inset-8 corner-bracket pointer-events-none"></div>

            <Card className="bg-card/80 backdrop-blur-md border-primary/30 p-12 relative overflow-hidden">
              {/* Animated background grid */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `linear-gradient(rgba(0, 255, 136, 0.3) 1px, transparent 1px),
                                 linear-gradient(90deg, rgba(0, 255, 136, 0.3) 1px, transparent 1px)`,
                backgroundSize: '40px 40px',
                animation: 'gridMove 20s linear infinite'
              }}></div>

              <div className="relative space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold font-mono">
                  <span className="text-foreground">READY TO</span>
                  <br />
                  <span className="text-primary glow-green">AUTOMATE?</span>
                </h2>
                <p className="text-lg text-muted-foreground max-w-xl mx-auto font-mono">
                  Join 500+ engineering teams already using CodeForge to ship better code, faster.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Button size="lg" className="font-mono text-base px-10 glow-green" asChild>
                    <a href="/signup">START_FREE_TRIAL</a>
                  </Button>
                  <Button variant="terminal" size="lg" className="font-mono text-base px-10" asChild>
                    <a href="/enterprise">ENTERPRISE_DEMO</a>
                  </Button>
                </div>

                <p className="text-xs text-muted-foreground font-mono pt-4">
                  14-day trial · No credit card required · Self-hosted or cloud
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border/30 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 font-mono text-sm">
            <div className="flex items-center gap-2">
              <span className="text-primary font-bold text-lg">CODE</span>
              <span className="text-secondary font-bold text-lg">FORGE</span>
              <span className="text-muted-foreground text-xs ml-2">© 2024</span>
            </div>
            <div className="flex items-center gap-6 text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">DOCS</a>
              <a href="#" className="hover:text-primary transition-colors">API</a>
              <a href="#" className="hover:text-primary transition-colors">STATUS</a>
              <a href="#" className="hover:text-primary transition-colors">PRIVACY</a>
              <a href="#" className="hover:text-primary transition-colors">TERMS</a>
            </div>
            <div className="text-muted-foreground font-mono text-xs text-center md:text-right">
              <div>SYSTEM_ID: CF-2077-89A2</div>
              <div>UPTIME: 99.997%</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
