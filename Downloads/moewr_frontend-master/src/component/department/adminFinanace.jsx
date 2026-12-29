import { useTranslation } from "react-i18next";
import MoewrFooter from "../../pages/footer";
import img1 from "../../assets/adminFinananc.png";
import img2 from "../../assets/adminLeader.png";

export default function AdminFinace() {
  const { t } = useTranslation("adminFinance");
  const mandates = t("mandates.items", { returnObjects: true });
  const tasks = t("tasks.items", { returnObjects: true });
  const values = t("values.items", { returnObjects: true });

  return (
    <>
      <div className="[--brand:#2FA8E1] left-[100px] top-[120px] [--brand-dark:#0A7FB8] [--ink:#002B5C]">
        <header id="intro" className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[var(--ink)] via-[var(--ink)] to-[var(--brand-dark)]" />
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
            <div className="text-white">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm backdrop-blur">
                <span className="inline-block w-2 h-2 rounded-full bg-[var(--brand)]" />
                {t("hero.badge")}
              </span>
              <h1 className="mt-5 text-3xl md:text-5xl font-extrabold leading-tight">{t("hero.title")}</h1>
              <p className="mt-4 text-white/80 md:text-lg">{t("hero.text")}</p>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-white/5 border border-white/10 backdrop-blur p-6 shadow-md">
                <img src={img1} alt={t("hero.badge")} className="ml-[100px] mt-[50px]" />
              </div>
            </div>
          </div>
        </header>

        <div className="h-1 bg-gradient-to-r from-[var(--brand)] via-[color:rgba(47,168,225,0.2)] to-transparent" />

        <section id="vision-mission" className="max-w-7xl mx-auto px-4 md:px-6 py-16">
          <div className="grid md:grid-cols-2 gap-8">
            <InfoPanel title={t("vision.title")} text={t("vision.text")} />
            <InfoPanel title={t("mission.title")} text={t("mission.text")} />
          </div>
        </section>

        <NumberedGrid id="mandates" title={t("mandates.title")} items={mandates} />
        <NumberedGrid id="tasks" title={t("tasks.title")} items={tasks} />
        <NumberedGrid id="values" title={t("values.title")} items={values} />

        <section id="team" className="max-w-7xl mx-auto px-4 md:px-6 py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="aspect-[16/11] rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <img src={img2} alt={t("leadership.title")} className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-[var(--brand-dark)]">{t("leadership.title")}</h3>
              <p className="mt-3 text-slate-700">{t("leadership.text")}</p>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border bg-white hover:shadow-md transition">
                  <h4 className="font-semibold text-[var(--brand-dark)]">{t("leadership.director")}</h4>
                  <p className="text-sm text-slate-700">{t("leadership.directorRole")}</p>
                </div>
                <div className="p-4 rounded-xl border bg-white hover:shadow-md transition">
                  <h4 className="font-semibold text-[var(--brand-dark)]">{t("leadership.contacts")}</h4>
                  <p className="text-sm text-slate-700">hradminfin-moewr@jubalandstate.so</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <MoewrFooter />
    </>
  );
}

function InfoPanel({ title, text }) {
  return (
    <div className="p-6 md:p-8 rounded-2xl border border-slate-200 bg-white shadow-md">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-[var(--brand)]/10 flex items-center justify-center" />
        <h2 className="text-xl md:text-2xl font-bold">{title}</h2>
      </div>
      <p className="mt-4 text-slate-700">{text}</p>
    </div>
  );
}

function NumberedGrid({ id, title, items }) {
  return (
    <section id={id} className="bg-slate-50/60">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <h3 className="text-2xl md:text-3xl font-bold text-center text-[var(--brand-dark)]">{title}</h3>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(([itemTitle, desc], index) => (
            <div key={itemTitle} className="p-6 bg-white rounded-xl border border-slate-200 hover:shadow-lg transition duration-200">
              <div className="w-10 h-10 rounded-md bg-[var(--brand)]/10 flex items-center justify-center">
                <span className="text-[var(--brand)] font-bold">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h4 className="mt-4 font-semibold text-[var(--brand-dark)]">{itemTitle}</h4>
              <p className="mt-2 text-sm text-slate-700">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
