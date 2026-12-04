import { useState, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { translateText, translateArray } from "../utils/translate"

export default function SchemeContent({
  scheme,
  proc,
  details,
  benefits
}) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language

  const [translation, setTx] = useState(null)
  const tx = translation?.lang === lang ? translation : null

  useEffect(() => {
    if (lang === "en") return
    let cancelled = false
    const ad = benefits.assistance_details ?? []
    Promise.all([
      translateText(details.description, lang),
      translateArray(details.technical_highlights ?? [], lang),
      translateText(benefits.disbursing_authority, lang),
      translateArray(scheme.eligibility ?? [], lang),
      translateArray(proc.steps ?? [], lang),
      translateText(proc.payment_note, lang),
      translateArray(scheme.documents_required ?? [], lang),
      translateArray(ad.map(b => b.scheme_component), lang),
      translateArray(ad.map(b => b.assistance), lang),
      translateArray(ad.map(b => b.max_limit), lang),
      translateArray(ad.map(b => b.implementing_agency), lang),
    ]).then(([desc, highlights, disbursing, eligibility, steps, paymentNote, documents, comps, assists, limits, agcs]) => {
      if (cancelled) return
      setTx({
        lang,
        description: desc,
        technical_highlights: highlights,
        disbursing_authority: disbursing,
        eligibility,
        steps,
        payment_note: paymentNote,
        documents,
        assistance_details: ad.map((b, i) => ({
          ...b,
          scheme_component: comps[i],
          assistance: assists[i],
          max_limit: limits[i],
          implementing_agency: agcs[i],
        })),
      })
    })
    return () => { cancelled = true }
  }, [lang, details, benefits, proc, scheme])

  const desc             = tx?.description             ?? details.description
  const highlights       = tx?.technical_highlights    ?? details.technical_highlights
  const disbursing       = tx?.disbursing_authority    ?? benefits.disbursing_authority
  const eligibility      = tx?.eligibility             ?? scheme.eligibility
  const steps            = tx?.steps                  ?? proc.steps
  const paymentNote      = tx?.payment_note            ?? proc.payment_note
  const documents        = tx?.documents               ?? scheme.documents_required
  const assistanceDetails = tx?.assistance_details     ?? benefits.assistance_details

  return (
    <>
      <section tabIndex={-1} id="details">
        <h2>{t("schemeDetail.content.detailsHeading")}</h2>
        <p>{desc || t("schemeDetail.content.noDescription")}</p>
        {highlights?.length > 0 && (
          <ul className="kc-detail-list">
            {highlights.map((highlight, i) => <li key={i}>{highlight}</li>)}
          </ul>
        )}
      </section>

      <section tabIndex={-1} id="benefits">
        <h2>{t("schemeDetail.content.benefitsHeading")}</h2>
        {assistanceDetails?.length > 0 ? (
          <ul className="kc-benefit-list">
            {assistanceDetails.map((benefit, i) => (
              <li key={i}>
                {benefit.scheme_component && <h3>{benefit.scheme_component}</h3>}
                <p>{benefit.assistance}</p>
                {benefit.max_limit && (
                  <p><strong>{t("schemeDetail.content.maxLimit")}</strong> {benefit.max_limit}</p>
                )}
                {benefit.implementing_agency && (
                  <p><strong>{t("schemeDetail.content.agency")}</strong> {benefit.implementing_agency}</p>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p>{t("schemeDetail.content.noBenefits")}</p>
        )}
        {disbursing && (
          <p><strong>{t("schemeDetail.content.disbursingAuthority")}</strong> {disbursing}</p>
        )}
      </section>

      <section tabIndex={-1} id="eligibility">
        <h2>{t("schemeDetail.content.eligibilityHeading")}</h2>
        {eligibility?.length > 0 ? (
          <ul className="kc-detail-list">
            {eligibility.map((condition, i) => <li key={i}>{condition}</li>)}
          </ul>
        ) : (
          <p>{t("schemeDetail.content.noEligibility")}</p>
        )}
      </section>

      <section tabIndex={-1} id="process">
        <h2>{t("schemeDetail.content.processHeading")}</h2>
        {(proc.mode || proc.portal_name) && (
          <dl className="kc-portal-facts">
            {proc.mode && <div><dt>{t("schemeDetail.content.mode")}</dt><dd>{proc.mode}</dd></div>}
            {proc.portal_name && <div><dt>{t("schemeDetail.content.portal")}</dt><dd>{proc.portal_name}</dd></div>}
          </dl>
        )}
        <div className="kc-portal-actions">
          {proc.portal_url && (
            <a href={proc.portal_url} target="_blank" rel="noopener noreferrer" className="kc-button kc-button-outline">
              {t("schemeDetail.content.visitPortal")}
            </a>
          )}
          {proc.application_status_url && proc.application_status_url !== proc.portal_url && (
            <a href={proc.application_status_url} target="_blank" rel="noopener noreferrer" className="kc-button kc-button-outline">
              {t("schemeDetail.content.checkStatus")}
            </a>
          )}
        </div>
        {steps?.length > 0 && (
          <ol className="kc-detail-list">
            {steps.map((step, i) => <li key={i}>{step}</li>)}
          </ol>
        )}
        {paymentNote && (
          <p><strong>{t("schemeDetail.content.note")}</strong> {paymentNote}</p>
        )}
      </section>

      <section tabIndex={-1} id="docs">
        <h2>{t("schemeDetail.content.docsHeading")}</h2>
        {documents?.length > 0 ? (
          <ul className="kc-detail-list">
            {documents.map((document, i) => <li key={i}>{document}</li>)}
          </ul>
        ) : (
          <p>{t("schemeDetail.content.noDocs")}</p>
        )}
      </section>
    </>
  )
}
