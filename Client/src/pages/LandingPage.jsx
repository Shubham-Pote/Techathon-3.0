import { Link, useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { FiArrowUpRight, FiShield } from "react-icons/fi"
import { LuSprout, LuWheat } from "react-icons/lu"
import SchemeSearch from "../Components/SchemeSearch"
import { useAuth } from "../context/AuthContext"
import "./landing.css"

const topics = [
  { category: "SUBSIDY", label: "landing.subsidies", description: "landing.subsidyDescription", icon: LuSprout },
  { category: "INSURANCE", label: "nav.insurance", description: "landing.insuranceDescription", icon: FiShield },
  { category: "WELFARE", label: "landing.farmerWelfare", description: "landing.welfareDescription", icon: LuWheat },
]

const steps = [
  { title: "landing.findStep", description: "schemes.filtersDesc" },
  { title: "landing.checkYourEligibility", description: "landing.eligibilityDescription" },
  { title: "landing.applyStep", description: "landing.applicationGuide" },
]

export default function LandingPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { user } = useAuth()

  function searchSchemes(query) {
    navigate(query ? "/home?" + new URLSearchParams({ q: query }) : "/home")
  }

  return (
    <main id="main-content" tabIndex={-1} className="landing-page">
      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="kc-shell landing-hero-layout">
          <div className="landing-hero-copy">
            <h1 id="landing-title">{t("hero.title1")} {t("hero.title2")}</h1>
            <p>{t("landing.heroSubtitle")}</p>
            <SchemeSearch onSearch={searchSchemes} />
            <Link className="landing-link" to="/home">{t("landing.exploreSchemes")}</Link>
          </div>
          <img className="landing-hero-image" src="/furrow-farm.webp" alt="" width="1448" height="1086" fetchPriority="high" />
        </div>
      </section>

      <section id="browse-support" className="landing-index" aria-labelledby="topic-heading">
        <div className="kc-shell">
          <h2 id="topic-heading">{t("landing.supportTypes")}</h2>
          <ul className="landing-topics">
            {topics.map((topic) => (
              <li key={topic.category}>
                <Link className="landing-topic" data-category={topic.category} to={"/home?category=" + topic.category}>
                  <topic.icon className="landing-topic-icon" aria-hidden="true" />
                  <span className="landing-topic-title">{t(topic.label)}</span>
                  <span className="landing-topic-description">{t(topic.description)}</span>
                  <FiArrowUpRight className="landing-topic-arrow" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <Link className="landing-link" to="/home">{t("schemes.allSchemes")}</Link>
        </div>
      </section>

      <section id="how-it-works" className="landing-guide" aria-labelledby="guide-heading">
        <div className="kc-shell">
          <h2 id="guide-heading">{t("nav.howItWorks")}</h2>
          <ol className="landing-steps">
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{t(step.title)}</h3>
                <p>{t(step.description)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="landing-next" aria-labelledby="landing-next-title">
        <div className="kc-shell landing-next-layout">
          <div>
            <h2 id="landing-next-title">{t(user ? "landing.exploreSchemes" : "landing.checkYourEligibility")}</h2>
            <p>{t(user ? "schemes.filtersDesc" : "auth.loginSubtitle")}</p>
          </div>
          <Link className="landing-button" to={user ? "/home" : "/login"}>
            {t(user ? "schemes.allSchemes" : "nav.login")}
          </Link>
        </div>
      </section>
    </main>
  )
}
