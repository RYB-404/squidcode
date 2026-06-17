"use client";

import { useEffect, useMemo, useState } from "react";

type BuilderProfile = {
  skillLevel: string;
  interests: string[];
  availableTime: string;
  goals: string[];
  tools: string[];
  preferredStyle: string;
};

type Opportunity = {
  title: string;
  description: string;
  deadline: string;
  link: string;
};

type IdeaBranch = {
  name: string;
  description: string;
  targetUser: string;
  problem: string;
  solution: string;
  difficulty: "Low" | "Medium" | "High";
  demoStrength: number;
  whyItCanWin: string;
};

type Outputs = {
  buildPlan: string;
  appStructure: string;
  codingPrompt: string;
  pitch: string;
  demoScript: string;
  checklist: string;
  roadmap: string;
};

type SquidProject = {
  id: string;
  profile: BuilderProfile;
  opportunity: Opportunity;
  selectedIdea: IdeaBranch;
  outputs: Outputs;
  createdAt: string;
};

const options = {
  interests: ["AI agents", "Web3", "games", "DeFi", "education", "productivity", "social apps"],
  goals: ["win prize", "learn", "build portfolio", "earn money", "find team"],
  tools: ["Lovable", "Bolt", "v0", "Cursor", "Replit", "Figma", "Notion", "ChatGPT"],
};

const defaultOpportunity = `0G Labs - Vibe Coding Tournament\nNo coding skills required\n$17,000 prize pool\nBuild an AI-native app, agent, companion, or game\nSubmit by June 23`;

const defaultProfile: BuilderProfile = {
  skillLevel: "no-code",
  interests: ["AI agents", "productivity", "Web3"],
  availableTime: "3 days",
  goals: ["win prize", "build portfolio"],
  tools: ["Lovable", "ChatGPT", "v0"],
  preferredStyle: "serious tool",
};

function toggle(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function makeIdeas(profile: BuilderProfile, opportunity: Opportunity): IdeaBranch[] {
  const theme = opportunity.description.toLowerCase().includes("agent") ? "AI agent" : "AI-native app";
  return [
    {
      name: "SquidCode",
      description: "AI builder companion that turns hackathon opportunities into full build-and-submit plans for non-coders.",
      targetUser: "Non-coders and beginner builders joining hackathons.",
      problem: "People want to join hackathons but get stuck choosing ideas, scoping MVPs, and preparing submissions.",
      solution: "Analyze profile plus opportunity, branch into project ideas, then generate MVP plan, coding prompt, pitch, demo script, and checklist.",
      difficulty: "Low",
      demoStrength: 94,
      whyItCanWin: `Directly matches ${theme} and "no coding skills required" by helping non-coders build with AI tools.`,
    },
    {
      name: "GrantRadar",
      description: "AI matcher for grants, bounties, and hackathons with fit score and application drafts.",
      targetUser: "Web3 and AI builders looking for funding opportunities.",
      problem: "Builders miss opportunities because info is scattered and requirements are unclear.",
      solution: "User pastes an opportunity, AI scores fit and creates application strategy plus draft.",
      difficulty: "Medium",
      demoStrength: 86,
      whyItCanWin: "Useful beyond one tournament and clear value for builder ecosystems.",
    },
    {
      name: "VibePitch",
      description: "AI pitch and demo generator for hackathon teams using no-code and vibe coding tools.",
      targetUser: "Hackathon teams needing clear demos fast.",
      problem: "Good projects lose because pitch, demo flow, and judging answers are weak.",
      solution: "Generate tagline, 60-second pitch, demo script, slide outline, and judging answers.",
      difficulty: "Low",
      demoStrength: 82,
      whyItCanWin: "Simple, polished, and easy to demo in under two minutes.",
    },
  ];
}

function makeOutputs(profile: BuilderProfile, opportunity: Opportunity, idea: IdeaBranch): Outputs {
  const tools = profile.tools.join(", ") || "Lovable, Bolt, v0, Cursor";
  return {
    buildPlan: `24-72 Hour Build Plan\n\nDay 1\n- Define landing page, profile form, and opportunity input.\n- Build static dashboard and idea branch cards.\n- Add mock AI generation logic.\n\nDay 2\n- Add project planner and tentacle output tabs.\n- Add copy buttons, markdown export, and localStorage saved projects.\n- Polish responsive UI and empty states.\n\nDay 3\n- Test full demo flow with 0G opportunity text.\n- Write README, pitch, and demo script.\n- Deploy to Vercel and record demo video.`,
    appStructure: `Pages / Sections\n- Landing hero\n- Builder Profile\n- Opportunity Analyzer\n- Idea Branches\n- Project Planner\n- Tentacle Outputs\n- Saved Projects\n\nCore Components\n- ProfileForm\n- OpportunityCard\n- IdeaBranchCard\n- OutputTabs\n- SavedProjectList\n- CopyButton\n\nData\n- BuilderProfile\n- Opportunity\n- IdeaBranch\n- SquidProject`,
    codingPrompt: `Build a web app called ${idea.name}.\n\nPurpose:\n${idea.description}\n\nTarget user:\n${idea.targetUser}\n\nCore flow:\n1. User creates builder profile.\n2. User pastes hackathon/grant/bounty opportunity.\n3. App analyzes fit.\n4. App generates project idea branches.\n5. User selects one branch.\n6. App generates MVP plan, app structure, AI coding prompt, pitch, demo script, checklist, and roadmap.\n\nDesign:\n- dark SaaS dashboard\n- purple/cyan gradient accents\n- card-based layout\n- copy buttons\n- localStorage saved projects\n- responsive mobile layout\n\nTools target: ${tools}.`,
    pitch: `${idea.name} helps non-coders join hackathons without getting stuck at the idea stage. Users paste an opportunity and create a builder profile. The app analyzes fit, branches the opportunity into strong project ideas, then generates everything needed to build and submit: MVP plan, app structure, AI coding prompt, pitch, demo script, checklist, and roadmap. Instead of requiring coding skills first, ${idea.name} turns one raw idea into a complete build-and-submit path.`,
    demoScript: `Demo Script\n\n1. Problem: Non-coders want to join hackathons but do not know what to build or how to submit.\n2. Create builder profile: no-code, interested in AI agents/Web3/productivity, available for ${profile.availableTime}.\n3. Paste opportunity: ${opportunity.title || "0G Labs Vibe Coding Tournament"}.\n4. Show fit analysis and best angle.\n5. Generate idea branches.\n6. Select ${idea.name}.\n7. Show generated build plan, app structure, coding prompt, pitch, demo script, and checklist.\n8. End line: One idea becomes every branch needed to build and submit.`,
    checklist: `Submission Checklist\n- Live demo URL\n- GitHub repository\n- README with problem, solution, features, tech stack, setup\n- 2-minute demo video\n- Screenshots\n- Project description\n- Pitch text\n- Credits and tools used\n- Deadline checked: ${opportunity.deadline || "confirm deadline"}\n- Final test on desktop and mobile`,
    roadmap: `Future Roadmap\n- Real AI integration via OpenRouter\n- Public opportunity board\n- Team matching for non-coders and developers\n- Submission quality score\n- Auto-generate README and slide deck\n- Browser extension for saving hackathon posts\n- Collaboration workspace`,
  };
}

function Button({ children, onClick, variant = "primary" }: { children: React.ReactNode; onClick?: () => void; variant?: "primary" | "ghost" }) {
  return (
    <button
      onClick={onClick}
      className={
        variant === "primary"
          ? "rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-violet-950/40 transition hover:scale-[1.02]"
          : "rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
      }
    >
      {children}
    </button>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/20 backdrop-blur">
      <h2 className="mb-4 text-xl font-bold text-white">{title}</h2>
      {children}
    </section>
  );
}

function copyText(text: string) {
  navigator.clipboard?.writeText(text);
}

export default function Home() {
  const [profile, setProfile] = useState<BuilderProfile>(defaultProfile);
  const [opportunity, setOpportunity] = useState<Opportunity>({ title: "0G Labs - Vibe Coding Tournament", description: defaultOpportunity, deadline: "June 23", link: "https://0g.ai/arena/zero-cup" });
  const [ideas, setIdeas] = useState<IdeaBranch[]>([]);
  const [selectedIdea, setSelectedIdea] = useState<IdeaBranch | null>(null);
  const [outputs, setOutputs] = useState<Outputs | null>(null);
  const [saved, setSaved] = useState<SquidProject[]>([]);
  const [tab, setTab] = useState<keyof Outputs>("buildPlan");

  useEffect(() => {
    const raw = localStorage.getItem("squidcode-projects");
    if (raw) setSaved(JSON.parse(raw));
  }, []);

  const fitScore = useMemo(() => {
    let score = 70;
    if (opportunity.description.toLowerCase().includes("no coding")) score += 12;
    if (opportunity.description.toLowerCase().includes("ai")) score += 10;
    if (profile.skillLevel === "no-code") score += 5;
    return Math.min(score, 97);
  }, [opportunity.description, profile.skillLevel]);

  const generateIdeas = () => {
    const next = makeIdeas(profile, opportunity);
    setIdeas(next);
    setSelectedIdea(next[0]);
    setOutputs(makeOutputs(profile, opportunity, next[0]));
  };

  const selectIdea = (idea: IdeaBranch) => {
    setSelectedIdea(idea);
    setOutputs(makeOutputs(profile, opportunity, idea));
  };

  const saveProject = () => {
    if (!selectedIdea || !outputs) return;
    const project: SquidProject = { id: crypto.randomUUID(), profile, opportunity, selectedIdea, outputs, createdAt: new Date().toISOString() };
    const next = [project, ...saved];
    setSaved(next);
    localStorage.setItem("squidcode-projects", JSON.stringify(next));
  };

  const exportMarkdown = () => {
    if (!selectedIdea || !outputs) return;
    const md = `# ${selectedIdea.name}\n\n${outputs.pitch}\n\n## Build Plan\n${outputs.buildPlan}\n\n## App Structure\n${outputs.appStructure}\n\n## Coding Prompt\n${outputs.codingPrompt}\n\n## Demo Script\n${outputs.demoScript}\n\n## Checklist\n${outputs.checklist}\n\n## Roadmap\n${outputs.roadmap}`;
    const blob = new Blob([md], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selectedIdea.name.toLowerCase()}-plan.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-[#070816] text-slate-200">
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.22),transparent_34%),radial-gradient(circle_at_70%_10%,rgba(139,92,246,0.28),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(20,184,166,0.12),transparent_34%)]" />
      <div className="relative mx-auto max-w-7xl px-5 py-8">
        <nav className="mb-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 to-violet-500 text-2xl">🦑</div>
            <div>
              <p className="text-lg font-black text-white">SquidCode</p>
              <p className="text-xs text-slate-400">branch one idea into build-ready outputs</p>
            </div>
          </div>
          <a className="text-sm font-semibold text-cyan-200" href="#builder">Start Branching</a>
        </nav>

        <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-cyan-100">AI-native hackathon companion for non-coders</p>
            <h1 className="max-w-4xl text-5xl font-black tracking-tight text-white md:text-7xl">Turn one idea into every branch you need to build and submit.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">SquidCode analyzes hackathons, grants, and bounties, then creates idea branches, MVP plans, AI coding prompts, pitches, demo scripts, and submission checklists.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={generateIdeas}>Generate Demo Project</Button>
              <Button variant="ghost" onClick={() => document.getElementById("builder")?.scrollIntoView({ behavior: "smooth" })}>Edit Profile</Button>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-violet-950/30">
            <div className="grid gap-3">
              {["Opportunity fit score", "Idea branches", "MVP roadmap", "AI coding prompt", "Pitch + demo script", "Submission checklist"].map((item, index) => (
                <div key={item} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/25 p-4">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-violet-500 font-black text-slate-950">{index + 1}</span>
                  <span className="font-semibold text-white">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mt-12 grid gap-6 lg:grid-cols-2" id="builder">
          <Panel title="1. Builder Profile">
            <div className="grid gap-4">
              <label className="text-sm font-bold text-slate-300">Skill level</label>
              <select className="rounded-2xl border border-white/10 bg-black/30 p-3 text-white" value={profile.skillLevel} onChange={(e) => setProfile({ ...profile, skillLevel: e.target.value })}>
                {['no-code','beginner','intermediate','developer'].map((item) => <option key={item}>{item}</option>)}
              </select>
              <label className="text-sm font-bold text-slate-300">Available time</label>
              <select className="rounded-2xl border border-white/10 bg-black/30 p-3 text-white" value={profile.availableTime} onChange={(e) => setProfile({ ...profile, availableTime: e.target.value })}>
                {['1 day','3 days','1 week','1 month'].map((item) => <option key={item}>{item}</option>)}
              </select>
              <label className="text-sm font-bold text-slate-300">Preferred style</label>
              <input className="rounded-2xl border border-white/10 bg-black/30 p-3 text-white" value={profile.preferredStyle} onChange={(e) => setProfile({ ...profile, preferredStyle: e.target.value })} />
              <ChipGroup title="Interests" values={options.interests} selected={profile.interests} onToggle={(value) => setProfile({ ...profile, interests: toggle(profile.interests, value) })} />
              <ChipGroup title="Goals" values={options.goals} selected={profile.goals} onToggle={(value) => setProfile({ ...profile, goals: toggle(profile.goals, value) })} />
              <ChipGroup title="Tools" values={options.tools} selected={profile.tools} onToggle={(value) => setProfile({ ...profile, tools: toggle(profile.tools, value) })} />
            </div>
          </Panel>

          <Panel title="2. Opportunity Analyzer">
            <div className="grid gap-4">
              <input className="rounded-2xl border border-white/10 bg-black/30 p-3 text-white" value={opportunity.title} onChange={(e) => setOpportunity({ ...opportunity, title: e.target.value })} placeholder="Opportunity title" />
              <textarea className="min-h-44 rounded-2xl border border-white/10 bg-black/30 p-3 text-white" value={opportunity.description} onChange={(e) => setOpportunity({ ...opportunity, description: e.target.value })} />
              <div className="grid gap-3 sm:grid-cols-2">
                <input className="rounded-2xl border border-white/10 bg-black/30 p-3 text-white" value={opportunity.deadline} onChange={(e) => setOpportunity({ ...opportunity, deadline: e.target.value })} placeholder="Deadline" />
                <input className="rounded-2xl border border-white/10 bg-black/30 p-3 text-white" value={opportunity.link} onChange={(e) => setOpportunity({ ...opportunity, link: e.target.value })} placeholder="Link" />
              </div>
              <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4">
                <p className="text-sm text-cyan-100">Fit Score</p>
                <p className="text-4xl font-black text-white">{fitScore}/100</p>
                <p className="mt-2 text-sm text-slate-300">Best angle: AI-native assistant for non-coder builders. Difficulty: low-medium. Risk: scope creep.</p>
              </div>
              <Button onClick={generateIdeas}>Generate Idea Branches</Button>
            </div>
          </Panel>
        </div>

        {ideas.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-4 text-2xl font-black text-white">3. Idea Branches</h2>
            <div className="grid gap-4 lg:grid-cols-3">
              {ideas.map((idea) => (
                <button key={idea.name} onClick={() => selectIdea(idea)} className={`rounded-3xl border p-5 text-left transition hover:-translate-y-1 ${selectedIdea?.name === idea.name ? "border-cyan-300 bg-cyan-300/10" : "border-white/10 bg-white/[0.04]"}`}>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xl font-black text-white">{idea.name}</h3>
                    <span className="rounded-full bg-violet-400/20 px-3 py-1 text-xs font-bold text-violet-100">{idea.demoStrength}% demo</span>
                  </div>
                  <p className="text-sm leading-6 text-slate-300">{idea.description}</p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-cyan-200">Why can win</p>
                  <p className="mt-1 text-sm text-slate-300">{idea.whyItCanWin}</p>
                </button>
              ))}
            </div>
          </section>
        )}

        {outputs && selectedIdea && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <Panel title="4. Selected Branch">
              <h3 className="text-3xl font-black text-white">{selectedIdea.name}</h3>
              <p className="mt-3 text-slate-300">{selectedIdea.solution}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button onClick={saveProject}>Save Project</Button>
                <Button variant="ghost" onClick={exportMarkdown}>Export Markdown</Button>
              </div>
            </Panel>
            <Panel title="5. Tentacle Outputs">
              <div className="mb-4 flex flex-wrap gap-2">
                {(Object.keys(outputs) as (keyof Outputs)[]).map((key) => (
                  <button key={key} onClick={() => setTab(key)} className={`rounded-full px-3 py-2 text-xs font-bold ${tab === key ? "bg-cyan-300 text-slate-950" : "bg-white/10 text-white"}`}>{key}</button>
                ))}
              </div>
              <pre className="max-h-[520px] overflow-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/35 p-4 text-sm leading-6 text-slate-200">{outputs[tab]}</pre>
              <div className="mt-4">
                <Button variant="ghost" onClick={() => copyText(outputs[tab])}>Copy Current Output</Button>
              </div>
            </Panel>
          </section>
        )}

        <section className="mt-8">
          <Panel title={`Saved Projects (${saved.length})`}>
            {saved.length === 0 ? <p className="text-slate-400">No saved projects yet.</p> : (
              <div className="grid gap-3">
                {saved.map((project) => (
                  <div key={project.id} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <p className="font-black text-white">{project.selectedIdea.name}</p>
                    <p className="text-sm text-slate-400">{project.opportunity.title} • {new Date(project.createdAt).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            )}
          </Panel>
        </section>
      </div>
    </main>
  );
}

function ChipGroup({ title, values, selected, onToggle }: { title: string; values: string[]; selected: string[]; onToggle: (value: string) => void }) {
  return (
    <div>
      <p className="mb-2 text-sm font-bold text-slate-300">{title}</p>
      <div className="flex flex-wrap gap-2">
        {values.map((value) => (
          <button key={value} type="button" onClick={() => onToggle(value)} className={`rounded-full border px-3 py-2 text-xs font-bold ${selected.includes(value) ? "border-cyan-300 bg-cyan-300/15 text-cyan-100" : "border-white/10 bg-white/5 text-slate-300"}`}>{value}</button>
        ))}
      </div>
    </div>
  );
}
