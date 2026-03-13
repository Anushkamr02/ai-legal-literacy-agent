import { Link } from "react-router-dom";
import { MessageCircle, Search, Shield, Scale, FileText, Lock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import heroImage from "@/assets/hero-illustration.png";

const features = [
  {
    icon: MessageCircle,
    title: "AI Legal Chat",
    description: "Ask questions about women's legal rights and get clear, simple explanations with section references.",
    link: "/chat",
  },
  {
    icon: Search,
    title: "Eligibility Finder",
    description: "Discover which laws protect you and which government schemes you qualify for based on your profile.",
    link: "/eligibility",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description: "No Aadhaar, no PAN, no identity documents. Your privacy is never compromised.",
    link: "/privacy",
  },
];

const stats = [
  { value: "50+", label: "Laws Covered" },
  { value: "100+", label: "Govt Schemes" },
  { value: "28", label: "States Supported" },
  { value: "100%", label: "Free & Private" },
];

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="gradient-warm">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col items-center gap-12 md:flex-row">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center md:text-left"
          >
            <span className="inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-accent-foreground">
              🛡️ Legal Awareness Tool
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-foreground md:text-5xl lg:text-6xl">
              Know Your Rights,{" "}
              <span className="text-primary">Protect Your Future</span>
            </h1>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">
              NyayaSakhi helps women understand their legal rights in simple language and discover
              government schemes they're eligible for — completely free and private.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link
                to="/chat"
                className="inline-flex items-center justify-center gap-2 rounded-xl gradient-hero px-6 py-3.5 font-display text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="h-4 w-4" /> Ask a Legal Question
              </Link>
              <Link
                to="/eligibility"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 font-display text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                <Search className="h-4 w-4" /> Find My Schemes
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 flex justify-center"
          >
            <img
              src={heroImage}
              alt="Empowered Indian women with legal shield"
              className="w-full max-w-md drop-shadow-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="border-y border-border bg-card">
      <div className="container mx-auto grid grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <div className="font-display text-3xl font-extrabold text-primary">{s.value}</div>
            <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Features */}
    <section className="container mx-auto px-4 py-16">
      <div className="mb-10 text-center">
        <h2 className="font-display text-3xl font-bold text-foreground">How NyayaSakhi Helps You</h2>
        <p className="mt-2 text-muted-foreground">Simple tools to understand complex legal rights</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
          >
            <Link
              to={f.link}
              className="group block rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-elevated hover:border-primary/30"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent">
                <f.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                Explore <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="gradient-navy">
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="font-display text-3xl font-bold text-primary-foreground">
          Every woman deserves to know her rights.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-secondary-foreground/80">
          Start exploring your legal rights and eligible government schemes today — completely free,
          completely private.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/chat"
            className="inline-flex items-center gap-2 rounded-xl gradient-hero px-6 py-3.5 font-display text-sm font-semibold text-primary-foreground shadow-soft"
          >
            <MessageCircle className="h-4 w-4" /> Start Chatting
          </Link>
          <Link
            to="/eligibility"
            className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/20 px-6 py-3.5 font-display text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            <Search className="h-4 w-4" /> Check Eligibility
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default Index;
