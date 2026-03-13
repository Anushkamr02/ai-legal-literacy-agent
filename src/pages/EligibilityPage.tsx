import { useState } from "react";
import { Search, MapPin, Calendar, Briefcase, Users, ChevronRight, Scale, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/Layout";
import { schemes } from "../data/schemes";

const states = [
  "Karnataka", "Maharashtra", "Tamil Nadu", "Delhi", "Uttar Pradesh", "Kerala",
  "Rajasthan", "Gujarat", "West Bengal", "Madhya Pradesh", "Bihar", "Telangana",
];

const ageGroups = ["Below 18", "18-25", "26-35", "36-45", "46-60", "Above 60"];
const employmentOptions = ["Employed", "Self-Employed", "Unemployed", "Student", "Homemaker"];
const categories = ["General", "SC", "ST", "OBC", "EWS"];

type Result = {
  type: "law" | "scheme";
  title: string;
  description: string;
  applicability: string;
  source: string;
};

const mockLaws: Result[] = [
  {
    type: "law",
    title: "Sexual Harassment of Women at Workplace Act, 2013",
    description: "Protects women from sexual harassment at workplace and mandates Internal Complaints Committees.",
    applicability: "All working women across India",
    source: "Ministry of Women and Child Development",
  },
  {
    type: "law",
    title: "Maternity Benefit Act, 1961",
    description: "Provides paid maternity leave and protects employment during pregnancy.",
    applicability: "Women employed in establishments with 10+ employees",
    source: "Ministry of Labour and Employment",
  },
  {
    type: "law",
    title: "Protection of Women from Domestic Violence Act, 2005",
    description: "Provides protection orders and legal remedies for domestic violence victims.",
    applicability: "All women in domestic relationships",
    source: "Ministry of Women and Child Development",
  }
];

const EligibilityPage = () => {

  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [age, setAge] = useState("");
  const [employment, setEmployment] = useState("");
  const [category, setCategory] = useState("");
  const [results, setResults] = useState<Result[] | null>(null);
  const [loading, setLoading] = useState(false);

  // Convert age group into numeric range
  const getAgeRange = () => {
    if (age === "Below 18") return [0, 17];
    if (age === "18-25") return [18, 25];
    if (age === "26-35") return [26, 35];
    if (age === "36-45") return [36, 45];
    if (age === "46-60") return [46, 60];
    if (age === "Above 60") return [60, 120];
    return [0, 120];
  };

  const findEligibleSchemes = (): Result[] => {

    const [minAge, maxAge] = getAgeRange();

    const filteredSchemes = schemes.filter((scheme: any) => {

      const stateMatch =
        scheme.state === "All" || scheme.state === state;

      const ageMatch =
        scheme.ageMin <= maxAge && scheme.ageMax >= minAge;

      const categoryMatch =
        scheme.category === "All" ||
        scheme.category === category ||
        (Array.isArray(scheme.category) && scheme.category.includes(category));

      const employmentMatch =
        scheme.employment === "All" ||
        scheme.employment === employment;

      return stateMatch && ageMatch && categoryMatch && employmentMatch;
    });

    const schemeResults: Result[] = filteredSchemes.map((s: any) => ({
      type: "scheme",
      title: s.name,
      description: s.description,
      applicability: `${s.state} - Women`,
      source: "Government Scheme"
    }));

    return [...mockLaws, ...schemeResults];
  };

  const handleSubmit = (e: React.FormEvent) => {

    e.preventDefault();
    setLoading(true);

    const results = findEligibleSchemes();

    setTimeout(() => {
      setResults(results);
      setLoading(false);
    }, 600);
  };

  return (
    <Layout>
      <div className="container mx-auto max-w-4xl px-4 py-8">

        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground">
            Find Your Rights & Schemes
          </h1>
          <p className="mt-2 text-muted-foreground">
            Answer a few questions to discover which laws protect you and which government schemes you're eligible for.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 shadow-card">

          <div className="grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium">
                <MapPin className="h-4 w-4 text-primary"/> State
              </label>

              <select value={state} onChange={(e)=>setState(e.target.value)} required
                className="w-full rounded-lg border px-3 py-2">

                <option value="">Select state</option>
                {states.map((s)=>(
                  <option key={s} value={s}>{s}</option>
                ))}

              </select>
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium">
                <MapPin className="h-4 w-4 text-primary"/> District
              </label>

              <input
                value={district}
                onChange={(e)=>setDistrict(e.target.value)}
                placeholder="Enter your district"
                className="w-full rounded-lg border px-3 py-2"
              />
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium">
                <Calendar className="h-4 w-4 text-primary"/> Age Group
              </label>

              <select value={age} onChange={(e)=>setAge(e.target.value)} required
                className="w-full rounded-lg border px-3 py-2">

                <option value="">Select age group</option>
                {ageGroups.map((a)=>(
                  <option key={a} value={a}>{a}</option>
                ))}

              </select>
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium">
                <Briefcase className="h-4 w-4 text-primary"/> Employment Status
              </label>

              <select value={employment} onChange={(e)=>setEmployment(e.target.value)} required
                className="w-full rounded-lg border px-3 py-2">

                <option value="">Select status</option>
                {employmentOptions.map((e)=>(
                  <option key={e} value={e}>{e}</option>
                ))}

              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium">
                <Users className="h-4 w-4 text-primary"/> Category
              </label>

              <select value={category} onChange={(e)=>setCategory(e.target.value)}
                className="w-full rounded-lg border px-3 py-2">

                <option value="">Select category</option>
                {categories.map((c)=>(
                  <option key={c} value={c}>{c}</option>
                ))}

              </select>
            </div>

          </div>

          <button type="submit" disabled={loading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-white font-semibold">

            {loading ? "Searching..." :
              <>
                <Search className="h-4 w-4"/> Find My Rights & Schemes
              </>
            }

          </button>
        </form>

        <AnimatePresence>
          {results && (
            <motion.div initial={{opacity:0}} animate={{opacity:1}} className="mt-8 space-y-4">

              <h2 className="font-bold text-xl">
                Results ({results.length} found)
              </h2>

              <div className="grid gap-4 md:grid-cols-2">

                {results.map((r,i)=>(
                  <div key={i} className="rounded-xl border p-5 bg-card">

                    <div className="flex items-center gap-2 mb-2">
                      {r.type==="law"
                        ? <Scale className="h-4 w-4"/>
                        : <FileText className="h-4 w-4"/>
                      }
                      <span className="text-xs font-semibold">
                        {r.type==="law"?"Law":"Scheme"}
                      </span>
                    </div>

                    <h3 className="font-semibold">{r.title}</h3>

                    <p className="text-sm mt-1 text-muted-foreground">
                      {r.description}
                    </p>

                    <p className="text-xs mt-2 text-primary">
                      {r.applicability}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      Source: {r.source}
                    </p>

                  </div>
                ))}

              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </Layout>
  );
};

export default EligibilityPage;
