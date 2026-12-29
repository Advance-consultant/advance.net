import { useTranslation } from "react-i18next";

export default function MoewrFooter() {
  const { t } = useTranslation("common");

  return (
    <footer className="bg-[#2E8B57] text-white w-full mt-10">
      <div className="border-b border-[#0A1A3F]/20">
        <div className="max-w-7xl mx-auto flex flex-col gap-3 sm:flex-row items-center justify-between px-4 py-3 text-sm">
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#" className="hover:text-[#0A1A3F] transition">{t("nav.about")}</a>
            <a href="#" className="hover:text-[#0A1A3F] transition">{t("nav.departments")}</a>
            <a href="#" className="hover:text-[#0A1A3F] transition">{t("nav.events")}</a>
            <a href="#" className="hover:text-[#0A1A3F] transition">{t("nav.contact")}</a>
          </nav>

          <div className="flex items-center gap-3">
            <span className="text-slate-900/70">{t("footer.followUs")}</span>
            <SocialLink label="Facebook" path="M22 12.06C22 6.53 17.52 2 12 2S2 6.53 2 12.06c0 5.02 3.66 9.19 8.44 9.94v-7.03H7.9v-2.9h2.54V9.41c0-2.5 1.5-3.88 3.78-3.88 1.1 0 2.25.2 2.25.2v2.46h-1.27c-1.25 0-1.64.78-1.64 1.58v1.9h2.79l-.45 2.9h-2.34V22c4.78-.75 8.44-4.92 8.44-9.94z" />
            <SocialLink label="Twitter" path="M3 3l7.2 9.6L3.5 21h2.2l5.7-6.6 4.6 6.6H21l-7.6-10.9L20.3 3h-2.2l-5.2 6-4.2-6H3z" />
            <SocialLink label="YouTube" path="M23.5 7.1a3.4 3.4 0 0 0-2.4-2.4C19.2 4 12 4 12 4s-7.2 0-9.1.7A3.4 3.4 0 0 0 .5 7.1 35 35 0 0 0 0 12a35 35 0 0 0 .5 4.9 3.4 3.4 0 0 0 2.4 2.4C4.8 20 12 20 12 20s7.2 0 9.1-.7a3.4 3.4 0 0 0 2.4-2.4A35 35 0 0 0 24 12a35 35 0 0 0-.5-4.9zM9.8 15.3V8.7L15.8 12l-6 3.3z" />
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-0 bg-[#2E8B57]" />
        <div className="relative max-w-7xl mx-auto grid gap-10 md:grid-cols-3 px-4 py-12">
          <div>
            <h3 className="text-lg font-semibold tracking-wide">MoEWR</h3>
            <p className="mt-3 text-sm leading-relaxed text-white"><span className="font-medium">{t("footer.addressLabel")}</span> {t("footer.address")}</p>
            <ul className="mt-4 space-y-3 text-sm">
              <FooterItem icon="clock"><span><span className="text-white">{t("footer.openingLabel")}</span> {t("footer.opening")}</span></FooterItem>
              {/* <FooterItem icon="phone"><span>{t("footer.phone")} 252 619993378</span></FooterItem> */}
              {/* <FooterItem icon="phone"><span>{t("footer.landline")} 03496941</span></FooterItem>
              <FooterItem icon="mail"><span>{t("footer.email")} <a href="mailto:Info@moewr-jubalandstate.so" className="hover:text-[#0A1A3F] underline decoration-[#0A1A3F]/40">Info@moewr-jubalandstate.so</a></span></FooterItem> */}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[#0A1A3F]/20">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-xs text-white">{t("footer.copyright")}</div>
      </div>
    </footer>
  );
}

function SocialLink({ label, path }) {
  return <a href="#" aria-label={label} className="p-1.5 rounded-full bg-white/70 hover:bg-white transition text-[#0A1A3F]"><svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d={path} /></svg></a>;
}
function FooterItem({ children }) {
  return <li className="flex items-start gap-3"><span className="w-5 h-5 mt-0.5 text-[#0A1A3F]">?</span>{children}</li>;
}

