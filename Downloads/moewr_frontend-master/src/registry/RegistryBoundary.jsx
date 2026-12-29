import { Component } from "react";
import { useTranslation } from "react-i18next";
class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
export default function RegistryBoundary({ children }) {
  const { t } = useTranslation("registry");
  return (
    <Boundary
      fallback={
        <section role="alert" className="registry-error">
          <h2>{t("moduleError")}</h2>
          <p>{t("moduleErrorDetail")}</p>
          <button type="button" onClick={() => window.location.reload()}>
            {t("reloadPage")}
          </button>
        </section>
      }
    >
      {children}
    </Boundary>
  );
}
