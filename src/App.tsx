import { useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  CodeXml,
  Home,
  Mail,
  Menu,
  Moon,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";

import {FaGithub as Github, FaLinkedin as Linkedin} from "react-icons/fa";

type NavItem = {
  label: string;
  id: string;
  icon: React.ElementType;
};

const navItems: NavItem[] = [
  { label: "Home", id: "home", icon: Home },
  { label: "About", id: "about", icon: User },
  { label: "Experience", id: "experience", icon: BriefcaseBusiness },
  { label: "Projects", id: "projects", icon: Code2 },
  { label: "Skills", id: "skills", icon: Sparkles },
  { label: "Contact", id: "contact", icon: Mail },
];


function Sidebar({
  activeSection,
  setActiveSection,
  mobileOpen,
  setMobileOpen,
}: {
  activeSection: string;
  setActiveSection: (id: string) => void;
  mobileOpen: boolean;
  setMobileOpen: (value: boolean) => void;
}) {
  const navigate = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`
          fixed left-3 top-3 z-50 flex h-[calc(100vh-24px)] w-[120px]
          flex-col rounded-[28px]  p-4 text-black
          transition-transform duration-300
          lg:left-4 lg:top-4 lg:h-[calc(100vh-32px)] lg:w-[80px]
          ${mobileOpen ? "translate-x-0" : "-translate-x-[120%]"}
          lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-3 py-3">
          <div className="flex h-1 w-11 items-center justify-center rounded-2xl border border-[#eaff32] text-xl font-bold text-[0000]">
            <CodeXml />
          </div>

          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-xl p-2 text-black hover:bg-black/10 hover:text-black lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-8 flex-1 flex-col gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`
                  flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition
                `}
              >
                <Icon
                  size={18}
                  strokeWidth={active ? 2.5 : 1.8}
                  className={active ? "text-black" : "text-black"}
                />


              </button>
            );
          })}
        </nav>

        {/* Social links */}
        <div className="mb-6 flex items-center justify-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/5 text-black/60 transition hover:bg-black/10 hover:text-black"
          >
            <Github size={18} />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/5 text-black/60 transition hover:bg-black/10 hover:text-black"
          >
            <Linkedin size={18} />
          </a>

          <a
            href="mailto:hello@example.com"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/5 text-black/60 transition hover:bg-white/10 hover:text-black"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-3 rounded-2xl bg-black/5 p-3">
          <div className="relative">
            <img
              src="https://i.pravatar.cc/100?img=12"
              alt="Adithiyan"
              className="h-11 w-11 rounded-xl object-cover"
            />

            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#151616] bg-[#b8d900]" />
          </div>

          <div>
            <p className="text-sm font-medium">Adithiyan</p>
            <p className="text-xs text-black/40">Full-Stack Developer</p>
          </div>
        </div>
      </aside>
    </>
  );
}




export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen text-[#171818]">
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main content */}
      <main className="min-h-screen lg:ml-[244px]">
        {/* <TopBar onMenu={() => setMobileOpen(true)} /> */}

        <div className="mx-auto max-w-[1700px] px-4 pb-10 sm:px-6 lg:px-8">
          {/* <HomeSection /> */}
          {/* <AboutSection /> */}
          {/* <ExperienceSection /> */}
          {/* <ProjectsSection /> */}
          {/* <SkillsSection /> */}
          {/* <ContactSection /> */}
        </div>
      </main>
    </div>
  );
}