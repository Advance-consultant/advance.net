import { Link } from "react-router-dom";
import logo from "../assets/tamarta.png";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../component/LanguageSwitcher";

export default function Header() {
  const { t } = useTranslation("common");
  const [isOpen, setIsOpen] = useState(false);
  const [open, setOpen] = useState({ about: false, departments: false, projects: false });
  const toggle = (key) => setOpen((s) => ({ ...s, [key]: !s[key] }));

  const aboutLinks = [
    ["/Ministry", t("nav.ministry")],
    ["/minister", t("nav.leadership")],
  ];
  const departmentLinks = [
    ["/water", t("nav.water")],
    ["/Energy", t("nav.energy")],
    ["/PlanningPolicy", t("nav.policyPlanning")],
    ["/Admin&finace", t("nav.adminFinance")],
    ["/Warehouse", t("nav.warehouse")],
    ["/WaterLabaratory", t("nav.waterLaboratory")],
  ];
  const projectLinks = [
    ["/EnergyProject", t("nav.energy")],
    ["/WaterProject", t("nav.water")],
    ["/Dashboard", t("nav.Dashboard")],
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#2E8B57]">
      <div className="mx-auto flex max-w-7xl items-center justify-between p-2">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="MOEWR" className="h-[64px] w-[64px] rounded-full object-cover sm:h-[80px] sm:w-[80px]" />
          <span className="hidden text-xl font-semibold text-white sm:block">{t("brand.short")}</span>
        </Link>

        <nav className="hidden items-center gap-6 text-white sm:flex">
          <Link to="/" className="text-lg hover:opacity-90">{t("nav.dashboard")}</Link>
          <Dropdown label={t("nav.about")} links={aboutLinks} extra={<span className="block px-4 py-2 hover:bg-gray-100">{t("nav.director")}</span>} />
          <Dropdown label={t("nav.departments")} links={departmentLinks} />
          <Dropdown label={t("nav.projects")} links={projectLinks} />
          <Link to="/AssessmentsPost" className="text-lg hover:opacity-90">{t("nav.publications")}</Link>
          <Link to="/EventPost" className="text-lg hover:opacity-90">{t("nav.events")}</Link>
          <Link to="/el-nino-report" className="text-lg hover:opacity-90">
  El Niño Report
</Link>
          <LanguageSwitcher />
        </nav>

        <button onClick={() => setIsOpen((v) => !v)} className="sm:hidden" aria-label="Toggle menu" aria-expanded={isOpen}>
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div className={isOpen ? "block sm:hidden" : "hidden sm:hidden"}>
        <nav className="space-y-4 bg-[#2E8B57] px-5 pb-6 pt-3 text-white">
          <MobileLink to="/" setIsOpen={setIsOpen}>{t("nav.dashboard")}</MobileLink>
          <MobileDropdown id="about" label={t("nav.about")} open={open.about} toggle={toggle} links={aboutLinks} setIsOpen={setIsOpen} extra={<span className="block rounded px-2 py-1 hover:bg-gray-100">{t("nav.director")}</span>} />
          <MobileDropdown id="projects" label={t("nav.projects")} open={open.projects} toggle={toggle} links={projectLinks} setIsOpen={setIsOpen} />
          <MobileDropdown id="departments" label={t("nav.departments")} open={open.departments} toggle={toggle} links={departmentLinks} setIsOpen={setIsOpen} />
          <MobileLink to="/AssessmentsPost" setIsOpen={setIsOpen}>{t("nav.publications")}</MobileLink>
          <MobileLink to="/EventPost" setIsOpen={setIsOpen}>{t("nav.events")}</MobileLink>
          <MobileLink to="/el-nino-report" setIsOpen={setIsOpen}>
  El Niño Report
</MobileLink>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="mt-2 inline-block rounded-lg bg-white px-4 py-2 text-[#2FA8E1]">{t("nav.contact")}</Link>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}

function Dropdown({ label, links, extra }) {
  return (
    <div className="relative group">
      <button className="flex items-center gap-1 text-lg">{label}<ChevronIcon /></button>
      <div className="absolute left-0 top-[15px] mt-2 hidden w-60 rounded-md bg-white py-2 text-sm text-black shadow-md group-hover:block">
        {links.map(([to, text]) => <Link key={to} to={to} className="block px-4 py-2 hover:bg-gray-100">{text}</Link>)}
        {extra}
      </div>
    </div>
  );
}

function MobileLink({ to, setIsOpen, children }) {
  return <Link to={to} onClick={() => setIsOpen(false)} className="block text-xl">{children}</Link>;
}

function MobileDropdown({ id, label, open, toggle, links, setIsOpen, extra }) {
  return (
    <div>
      <button onClick={() => toggle(id)} className="flex w-full items-center justify-between text-left text-xl">
        <span>{label}</span><ChevronIcon up={open} />
      </button>
      {open && (
        <div className="mt-2 space-y-2 rounded-md bg-white p-2 text-black">
          {links.map(([to, text]) => <Link key={to} to={to} onClick={() => setIsOpen(false)} className="block rounded px-2 py-1 hover:bg-gray-100">{text}</Link>)}
          {extra}
        </div>
      )}
    </div>
  );
}

function ChevronIcon({ up = false }) {
  return <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d={up ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} /></svg>;
}
function MenuIcon() { return <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>; }
function CloseIcon() { return <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>; }

