import { Shield, Lock, Eye, AlertTriangle } from "lucide-react";
import Layout from "@/components/Layout";

const sections = [
  {
    icon: Lock,
    title: "No Personal Data Collection",
    content: "NyayaSakhi does not collect, store, or process any personally identifiable information such as Aadhaar numbers, PAN cards, phone numbers, or identity documents. Your privacy is our highest priority.",
  },
  {
    icon: Eye,
    title: "What Information We Use",
    content: "We only use the general profile information you voluntarily provide in the eligibility form (state, age group, employment status) to match you with relevant laws and schemes. This information is not stored or linked to your identity.",
  },
  {
    icon: Shield,
    title: "Chat Privacy",
    content: "Your chat conversations are processed to provide legal information and are not permanently stored or used for training purposes. Each session is independent and anonymous.",
  },
  {
    icon: AlertTriangle,
    title: "Data Sources",
    content: "All legal information is sourced from official government portals, statutory bodies, and public domain Acts. We do not use unverified or unofficial sources.",
  },
];

const PrivacyPage = () => (
  <Layout>
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent">
          <Shield className="h-7 w-7 text-primary" />
        </div>
        <h1 className="font-display text-3xl font-bold text-foreground">Privacy & Disclaimer</h1>
        <p className="mt-2 text-muted-foreground">Your rights, your data, your control.</p>
      </div>

      <div className="space-y-6">
        {sections.map((s, i) => (
          <div key={i} className="rounded-xl border border-border bg-card p-6 shadow-card">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
              <h2 className="font-display text-lg font-semibold text-foreground">{s.title}</h2>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{s.content}</p>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="mt-10 rounded-xl border-2 border-primary/20 bg-accent p-6">
        <h2 className="mb-3 font-display text-lg font-bold text-foreground">⚖️ Legal Disclaimer</h2>
        <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            <strong className="text-foreground">NyayaSakhi is a legal awareness tool, NOT a legal advisory service.</strong>
          </p>
          <p>
            The information provided through this platform is for general informational purposes only and does not constitute legal advice. While we strive to ensure accuracy, laws and regulations may change.
          </p>
          <p>
            We strongly recommend consulting a qualified lawyer or legal professional for advice specific to your situation. NyayaSakhi is not a substitute for professional legal counsel.
          </p>
          <p>
            This platform is not affiliated with, endorsed by, or connected to any government body or legal authority.
          </p>
        </div>
      </div>
    </div>
  </Layout>
);

export default PrivacyPage;
