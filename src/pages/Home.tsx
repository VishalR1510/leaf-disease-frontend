import { Leaf, Scan, Shield, Zap, ArrowRight, Github, Mail, Sprout, Bug, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";

const features = [
  {
    icon: Scan,
    title: "Instant Detection",
    description: "Upload a leaf image and get disease detection results in seconds using AI-powered analysis.",
  },
  {
    icon: Bug,
    title: "Multi-Disease Support",
    description: "Detect a wide variety of plant diseases across multiple crop species with high accuracy.",
  },
  {
    icon: Shield,
    title: "Treatment Suggestions",
    description: "Receive actionable treatment recommendations to protect your crops and improve yield.",
  },
  {
    icon: FileText,
    title: "Downloadable Reports",
    description: "Generate and download detailed PDF reports of your detection results for record keeping.",
  },
];

const Home = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[image:var(--gradient-primary)] opacity-[0.04]" />
        <div className="container mx-auto flex flex-col items-center px-6 py-24 text-center md:py-32">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            <Sprout className="h-4 w-4" />
            AI-Powered Plant Health
          </div>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Welcome to{" "}
            <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
              LeafGuard AI
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Detect plant diseases instantly by uploading a leaf image. Get accurate AI-driven results with treatment suggestions — all in your browser.
          </p>
          <div className="mt-8 flex gap-4">
            <Link to="/analyze">
              <Button variant="nature" size="lg">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="rounded-full" onClick={() => {
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
            }}>
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-t border-border bg-card">
        <div className="container mx-auto px-6 py-20 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">About LeafGuard AI</h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              LeafGuard AI is a smart plant health assistant that uses advanced image recognition to identify diseases in plant leaves. Simply upload a photo of a leaf and our AI model analyzes the image to detect potential diseases, provide confidence scores, and suggest effective treatments. Whether you're a farmer, researcher, or gardening enthusiast — LeafGuard AI helps you protect your plants with zero hassle.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { value: "50+", label: "Diseases Detected" },
              { value: "95%", label: "Accuracy Rate" },
              { value: "100%", label: "Free to Use" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-border bg-background p-6 text-center shadow-card">
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t border-border">
        <div className="container mx-auto px-6 py-20 md:py-24">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">Features</h2>
            <p className="mt-3 text-muted-foreground">Everything you need to keep your plants healthy.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links / Footer */}
      <footer className="border-t border-border bg-[image:var(--gradient-navbar)]">
        <div className="container mx-auto px-6 py-12">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-2">
                <Leaf className="h-6 w-6 text-primary-foreground" />
                <span className="text-lg font-bold text-primary-foreground">LeafGuard AI</span>
              </div>
              <p className="mt-3 text-sm text-primary-foreground/70">
                AI-powered plant disease detection to help you grow healthier crops.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-primary-foreground">Quick Links</h4>
              <ul className="mt-3 space-y-2">
                {[
                  { label: "Home", href: "/" },
                  { label: "Analyze Leaf", href: "/analyze" },
                  { label: "About", href: "#about" },
                  { label: "Features", href: "#features" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-primary-foreground">Connect</h4>
              <div className="mt-3 flex gap-3">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground/80 transition-colors hover:bg-primary-foreground/20 hover:text-primary-foreground">
                  <Github className="h-4 w-4" />
                </a>
                <a href="mailto:hello@leafguard.ai"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground/80 transition-colors hover:bg-primary-foreground/20 hover:text-primary-foreground">
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-primary-foreground/10 pt-6 text-center text-xs text-primary-foreground/50">
            © 2026 LeafGuard AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
