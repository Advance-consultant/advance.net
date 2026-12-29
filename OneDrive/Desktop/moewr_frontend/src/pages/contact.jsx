import { useTranslation } from "react-i18next";
import MoewrFooter from "./footer";

export default function Contact() {
  const { t } = useTranslation("common");
  const contactItems = [
    { label: t("pages.contact.address"), value: t("footer.address") },
    // { label: t("pages.contact.phone"), value: "+252 619 993 378", href: "tel:+252619993378" },
    { label: t("pages.contact.landline"), value: "03496941" },
    // { label: t("pages.contact.email"), value: "Info@moewr-jubalandstate.so", href: "mailto:Info@moewr-jubalandstate.so" },
    { label: t("pages.contact.openingHours"), value: t("footer.opening") },
  ];

  return (
    <>
      <main className="min-h-screen bg-slate-50 px-4 pb-12 pt-28">
        <section className="mx-auto max-w-5xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#2E8B57]">{t("pages.contact.eyebrow")}</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">{t("pages.contact.title")}</h1>
            <p className="mt-3 max-w-3xl text-slate-600">{t("pages.contact.intro")}</p>
          </div>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {contactItems.map((item) => (
              <div key={item.label} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                <dt className="text-xs font-semibold uppercase text-slate-500">{item.label}</dt>
                <dd className="mt-2 text-base font-medium text-slate-900">
                  {item.href ? <a className="hover:text-[#2E8B57]" href={item.href}>{item.value}</a> : item.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <MoewrFooter />
    </>
  );
}
