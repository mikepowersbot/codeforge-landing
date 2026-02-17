import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function BrandGuidelines() {
  return (
    <div className="min-h-screen bg-background py-16 px-6">
      <div className="max-w-5xl mx-auto space-y-16">

        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-mono">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span>BRAND_ID: CF-2077</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-mono">
            <span className="text-foreground">CODE</span>
            <span className="text-primary">FORGE</span>
            <span className="text-secondary"> BRAND</span>
            <br />
            <span className="text-foreground">GUIDELINES</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto font-mono text-sm">
            Everything you need to represent CodeForge with consistency and impact. This is our visual and verbal identity system.
          </p>
        </div>

        {/* Identity Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold font-mono text-primary">01 // IDENTITY</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Name</CardTitle>
                <CardDescription>What we&apos;re called</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="font-mono text-2xl font-bold">
                  <span className="text-primary">Code</span>
                  <span className="text-secondary">Forge</span>
                </div>
                <p className="text-sm text-muted-foreground font-mono">
                  Pronounced: /kōd fôrj/ <br />
                  Capitalization: CodeForge (title), CodeForge (sentence), CODEFORGE (all caps)
                </p>
                <div className="pt-4 border-t border-border/30 font-mono text-xs space-y-2">
                  <div><span className="text-primary">✓</span> Do: &quot;CodeForge transformed our workflow.&quot;</div>
                  <div><span className="text-destructive">✗</span> Don&apos;t: &quot;Codeforge&quot; or &quot;codeforge&quot;</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tagline</CardTitle>
                <CardDescription>Our promise to the world</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="font-mono text-lg font-semibold text-foreground">
                  &quot;Where Code Becomes Autonomous&quot;
                </p>
                <p className="text-sm text-muted-foreground font-mono">
                  This is our primary tagline. It conveys our unique position: we&apos;re not an assistant, we&apos;re an autonomous platform.
                </p>
                <div className="pt-4 border-t border-border/30 font-mono text-xs space-y-2">
                  <div><span className="text-primary">✓</span> Use in hero sections and key marketing</div>
                  <div><span className="text-destructive">✗</span> Don&apos;t modify or create variants</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Colors Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold font-mono text-primary">02 // COLOR PALETTE</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Primary Colors</CardTitle>
                <CardDescription>The core identity colors</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 border-2 border-border/50 rounded" style={{ backgroundColor: '#00FF88' }}></div>
                    <div>
                      <div className="font-mono font-bold text-foreground">NEURAL GREEN</div>
                      <div className="text-sm text-muted-foreground font-mono">#00FF88</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Used for: Primary buttons, links, focus states, key highlights
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 border-2 border-border/50 rounded" style={{ backgroundColor: '#00CCFF' }}></div>
                    <div>
                      <div className="font-mono font-bold text-foreground">CYBERNETIC CYAN</div>
                      <div className="text-sm text-muted-foreground font-mono">#00CCFF</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Used for: Secondary actions, data visualization, accents
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 border-2 border-border/50 rounded" style={{ backgroundColor: '#FF00FF' }}></div>
                    <div>
                      <div className="font-mono font-bold text-foreground">SYNTHWAVE MAGENTA</div>
                      <div className="text-sm text-muted-foreground font-mono">#FF00FF</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Used for: Alerts, warnings, special CTAs, emphasis
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Neutral Colors</CardTitle>
                <CardDescription>The terminal darkness</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 border-2 border-border/50 rounded" style={{ backgroundColor: '#050505' }}></div>
                    <div>
                      <div className="font-mono font-bold text-foreground">VOID BLACK</div>
                      <div className="text-sm text-muted-foreground font-mono">#050505</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Backgrounds, primary surface color
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 border-2 border-border/50 rounded" style={{ backgroundColor: '#111111' }}></div>
                    <div>
                      <div className="font-mono font-bold text-foreground">TERMINAL GRAY</div>
                      <div className="text-sm text-muted-foreground font-mono">#111111</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Cards, elevated surfaces, component backgrounds
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 border-2 border-border/50 rounded" style={{ backgroundColor: '#1a1a1a' }}></div>
                    <div>
                      <div className="font-mono font-bold text-foreground">BORDER GRAY</div>
                      <div className="text-sm text-muted-foreground font-mono">#1A1A1A</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Borders, dividers, input strokes
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-card/50">
            <CardHeader>
              <CardTitle>Color Usage Rules</CardTitle>
              <CardDescription>When to use what</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6 font-mono text-sm">
              <div className="space-y-3">
                <div>
                  <span className="text-primary font-bold">Primary (Green):</span>
                  <p className="text-muted-foreground text-xs mt-1">Main CTAs, critical actions, success states, brand emphasis</p>
                </div>
                <div>
                  <span className="text-secondary font-bold">Secondary (Cyan):</span>
                  <p className="text-muted-foreground text-xs mt-1">Secondary actions, links, info indicators, data points</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="text-accent font-bold">Accent (Magenta):</span>
                  <p className="text-muted-foreground text-xs mt-1">Warnings, beta features, limited-time offers, counters</p>
                </div>
                <div>
                  <span className="text-destructive font-bold">Destructive (Red):</span>
                  <p className="text-muted-foreground text-xs mt-1">Delete actions, error states, danger zones</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Typography Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold font-mono text-primary">03 // TYPOGRAPHY</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Fonts</CardTitle>
                <CardDescription>Our type system</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <div className="font-mono text-sm text-muted-foreground mb-2">HEADINGS & UI</div>
                    <div className="text-2xl font-bold" style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}>
                      JetBrains Mono
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 font-mono">
                      Our primary display font. Monospace for that terminal aesthetic.
                      <br/>Weights: 400, 500, 600, 700
                    </p>
                  </div>

                  <div>
                    <div className="font-mono text-sm text-muted-foreground mb-2">BODY TEXT</div>
                    <div className="text-lg" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
                      Inter
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 font-mono">
                      Highly readable sans-serif for longer text.
                      <br/>Weights: 300, 400, 500, 600, 700
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Type Scale</CardTitle>
                <CardDescription>Sizing and hierarchy</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 font-mono text-sm">
                  <div className="flex items-baseline gap-4">
                    <span className="text-muted-foreground w-20">Hero</span>
                    <span className="text-5xl font-bold">5rem / 80px</span>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <span className="text-muted-foreground w-20">H1</span>
                    <span className="text-3xl font-bold">3rem / 48px</span>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <span className="text-muted-foreground w-20">H2</span>
                    <span className="text-2xl font-bold">2rem / 32px</span>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <span className="text-muted-foreground w-20">Body</span>
                    <span className="text-base">1rem / 16px</span>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <span className="text-muted-foreground w-20">Caption</span>
                    <span className="text-sm">0.75rem / 12px</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Voice & Tone Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold font-mono text-primary">04 // VOICE & TONE</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Our Voice</CardTitle>
                <CardDescription>How we sound</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 font-mono text-sm">
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <span className="text-primary mt-1">▸</span>
                    <p><span className="text-foreground font-semibold">Precise:</span> We speak with technical accuracy. Jargon is fine when it&apos;s the right word.</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-primary mt-1">▸</span>
                    <p><span className="text-foreground font-semibold">Confident:</span> We state capabilities as facts, not possibilities.</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-primary mt-1">▸</span>
                    <p><span className="text-foreground font-semibold">Slightly Futuristic:</span> We&apos;re building the future, not just improving the present.</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-primary mt-1">▸</span>
                    <p><span className="text-foreground font-semibold">System-Oriented:</span> Think terminal output, not marketing brochure.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Our Tone</CardTitle>
                <CardDescription>Contextual adjustments</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 font-mono text-sm">
                <div className="space-y-3">
                  <div>
                    <p className="text-foreground font-semibold mb-1">Error messages</p>
                    <p className="text-muted-foreground">Terse, technical, actionable. &quot;Connection failed. Retry or check network.&quot;</p>
                  </div>
                  <div>
                    <p className="text-foreground font-semibold mb-1">Marketing pages</p>
                    <p className="text-muted-foreground">Bold, visionary, benefit-driven. &quot;Where Code Becomes Autonomous.&quot;</p>
                  </div>
                  <div>
                    <p className="text-foreground font-semibold mb-1">Documentation</p>
                    <p className="text-muted-foreground">Clear, concise, example-rich. Assume reader is competent but not omniscient.</p>
                  </div>
                  <div>
                    <p className="text-foreground font-semibold mb-1">Social media</p>
                    <p className="text-muted-foreground">Punchy, sometimes witty, always relevant. Emoji use: minimal, strategic.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Writing Examples</CardTitle>
              <CardDescription>Do&apos;s and don&apos;ts</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-8 font-mono text-sm">
              <div className="space-y-4">
                <div className="text-primary font-semibold mb-2">✓ DO</div>
                <ul className="space-y-2 text-muted-foreground">
                  <li>&quot;Deploy 10x faster with autonomous agents.&quot;</li>
                  <li>&quot;The ReviewBot caught 47 security issues.&quot;</li>
                  <li>&quot;Initialize the Forge. Start free trial.&quot;</li>
                  <li>&quot;Zero-config infrastructure generation.&quot;</li>
                  <li>&quot;system.status: OPERATIONAL&quot;</li>
                </ul>
              </div>
              <div className="space-y-4">
                <div className="text-destructive font-semibold mb-2">✗ DON&apos;T</div>
                <ul className="space-y-2 text-muted-foreground">
                  <li>&quot;Revolutionize your coding experience!&quot;</li>
                  <li>&quot;Our AI is really smart and fast.&quot;</li>
                  <li>&quot;Click here to get started now.&quot;</li>
                  <li>&quot;We provide the best code assistant.&quot;</li>
                  <li>Using Comic Sans or Papyrus</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* UI Components Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold font-mono text-primary">05 // UI COMPONENTS</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Buttons</CardTitle>
                <CardDescription>Interactive elements</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <div className="text-xs text-muted-foreground font-mono mb-2">PRIMARY</div>
                    <div className="bg-primary text-primary-foreground px-6 py-3 inline-block font-mono text-sm text-center">
                      INITIATE
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 font-mono">
                      Background: #00FF88 | Text: #050505<br/>
                      Border: #00FF88 | Hover: #00CC76
                    </p>
                  </div>

                  <div>
                    <div className="text-xs text-muted-foreground font-mono mb-2">SECONDARY</div>
                    <div className="bg-secondary text-secondary-foreground px-6 py-3 inline-block font-mono text-sm text-center">
                      ACCESS_LOGS
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 font-mono">
                      Background: #00CCFF | Text: #050505<br/>
                      Border: #00CCFF | Hover: #00B3E6
                    </p>
                  </div>

                  <div>
                    <div className="text-xs text-muted-foreground font-mono mb-2">OUTLINE / TERMINAL</div>
                    <div className="bg-transparent border border-foreground/30 text-foreground px-6 py-3 inline-block font-mono text-sm text-center hover:border-primary hover:text-primary hover:glow-green">
                      DEPLOY_BINARY
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 font-mono">
                      Background: transparent | Text: #E0E0E0<br/>
                      Border: #1A1A1A → #00FF88 (hover)
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cards</CardTitle>
                <CardDescription>Content containers</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-xs text-muted-foreground font-mono mb-2">DEFAULT CARD</div>
                <div className="bg-card border border-border/50 p-4 relative corner-bracket">
                  <div className="font-mono text-sm text-primary mb-2">MODULE_NAME</div>
                  <div className="font-mono text-xs text-muted-foreground mb-3">MODULE_DESCRIPTION</div>
                  <div className="text-sm text-foreground/70 font-mono">Module description and details.</div>
                  <div className="mt-4 pt-3 border-t border-border/20">
                    <button className="bg-transparent border border-primary text-primary px-3 py-1 text-xs font-mono hover:bg-primary/10">
                      INITIALIZE
                    </button>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground font-mono">
                  Background: #0F0F0F | Border: 1px solid #1A1A1A (30% opacity)<br/>
                  Rounded: none (square) | Corner bracket: 1px #00FF88
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Additional Effects */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold font-mono text-primary">06 // SPECIAL EFFECTS</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Scanlines</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground font-mono mb-3">
                  Subtle horizontal lines overlay entire page (opacity 0.03).
                </p>
                <div className="h-16 border border-border/50 scanlines bg-card"></div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Corner Brackets</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground font-mono mb-3">
                  Small L-shapes in corners of important containers.
                </p>
                <div className="h-16 border border-border/50 corner-bracket bg-card"></div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Glow Effects</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground font-mono mb-3">
                  Text shadow on key elements.
                </p>
                <div className="space-y-2 font-mono text-sm">
                  <div className="text-primary glow-green">GLOW_GREEN</div>
                  <div className="text-secondary glow-cyan">GLOW_CYAN</div>
                  <div className="text-accent glow-magenta">GLOW_MAGENTA</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <div className="pt-8 border-t border-border/30 text-center">
          <p className="text-muted-foreground font-mono text-xs">
            CodeForge Brand Guidelines v1.0 | Last updated: 2024-02-17<br/>
            Questions about brand usage? Contact: brand@codeforge.ai
          </p>
        </div>
      </div>
    </div>
  );
}
