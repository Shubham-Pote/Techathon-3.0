import { useState } from "react"
import { useTranslation } from "react-i18next"
import { FiDownload } from "react-icons/fi"

const palette = {
  ink: "#211b14",
  muted: "#574b3d",
  paper: "#f4efe5",
  rule: "#bdb09b",
}

function linesOf(value) {
  return (Array.isArray(value) ? value : [value])
    .filter(item => typeof item === "string" && item.trim())
    .map(item => item.trim().replace(/₹\s*/g, "Rs. "))
}

async function saveSchemePdf(scheme, details, benefits, proc) {
  const { jsPDF } = await import("jspdf")
  const doc = new jsPDF()
  const { width, height } = doc.internal.pageSize
  const margin = 16
  const measure = width - 2 * margin
  const bottom = height - 22
  let y = 0

  function startPage() {
    doc.setFillColor(palette.paper)
    doc.rect(0, 0, width, 25, "F")
    doc.setFont("helvetica", "bold").setFontSize(13).setTextColor(palette.ink)
    doc.text("Krishiculture", margin, 16)
    y = 36
  }

  function keepSpace(space) {
    if (y + space <= bottom) return
    doc.addPage()
    startPage()
  }

  function write(text, { size = 11, leading = 5.5, bold = false, indent = 0 } = {}) {
    doc.setFont("helvetica", bold ? "bold" : "normal").setFontSize(size)
    const lines = doc.splitTextToSize(text, measure - indent)
    for (const line of lines) {
      keepSpace(leading)
      doc.setFont("helvetica", bold ? "bold" : "normal").setFontSize(size).setTextColor(palette.ink)
      doc.text(line, margin + indent, y)
      y += leading
    }
  }

  function section(label, space = 19) {
    y += 3
    keepSpace(space)
    doc.setDrawColor(palette.rule)
    doc.line(margin, y - 2, width - margin, y - 2)
    y += 5
    write(label, { size: 13, bold: true, leading: 8 })
  }

  function list(label, items, numbered = false) {
    if (!items.length) return
    section(label, numbered && items.length > 1 ? 28 : 19)
    items.forEach((item, index) => {
      if (numbered) {
        keepSpace(6)
        doc.setFont("helvetica", "normal").setFontSize(11).setTextColor(palette.muted)
        doc.text(String(index + 1) + ".", margin, y)
      }
      write(item, { indent: numbered ? 8 : 0 })
      y += 2
    })
  }

  startPage()
  const name = linesOf(scheme.scheme_name)[0] || "Scheme details"
  write(name, { size: 20, bold: true, leading: 8.5 })
  const facts = linesOf([scheme.state, proc.mode])
  if (facts.length) write(facts.join(" / "), { size: 10 })
  y += 4
  list("Overview", [...linesOf(details.description), ...linesOf(details.technical_highlights)])
  list("Financial assistance", linesOf(details.financial_assistance_summary))

  const records = Array.isArray(benefits.assistance_details) ? benefits.assistance_details : []
  const authority = linesOf(benefits.disbursing_authority)[0]
  if (records.length || authority) {
    section("Benefits")
    for (const record of records) {
      const title = linesOf(record?.scheme_component)[0]
      const assistance = linesOf(record?.assistance)[0]
      const limit = linesOf(record?.max_limit)[0]
      const agency = linesOf(record?.implementing_agency)[0]
      if (title) {
        keepSpace(16)
        write(title, { bold: true })
      }
      if (assistance) write(assistance)
      if (limit) write("Maximum: " + limit)
      if (agency) write("Agency: " + agency)
      y += 3
    }
    if (authority) write("Disbursing authority: " + authority)
  }

  list("Eligibility", linesOf(scheme.eligibility))
  list("Application steps", linesOf(proc.steps), true)
  list("Application information", [...new Set(linesOf([proc.portal_name, proc.portal_url, proc.application_status_url, proc.payment_note]))])
  list("Documents required", linesOf(scheme.documents_required))

  const pages = doc.getNumberOfPages()
  for (let page = 1; page <= pages; page++) {
    doc.setPage(page)
    doc.setDrawColor(palette.rule)
    doc.line(margin, height - 16, width - margin, height - 16)
    doc.setFont("helvetica", "normal").setFontSize(9).setTextColor(palette.muted)
    doc.text("Krishiculture", margin, height - 10)
    doc.text(page + " / " + pages, width - margin, height - 10, { align: "right" })
  }
  doc.save(name.replace(/\s+/g, "_") + "_Details.pdf")
}

export default function DownloadButton({ scheme, details, benefits, proc }) {
  const { t } = useTranslation()
  const [status, setStatus] = useState("idle")

  async function handleDownload() {
    setStatus("loading")
    try {
      await saveSchemePdf(scheme, details, benefits, proc)
      setStatus("idle")
    } catch {
      setStatus("error")
    }
  }

  return (
    <div className="kc-download">
      <button type="button" onClick={handleDownload} disabled={status === "loading"} className="kc-button kc-button-outline">
        <FiDownload aria-hidden="true" />
        {t(status === "loading" ? "schemeDetail.preparingDownload" : "schemeDetail.download")}
      </button>
      {status === "error" && <p role="alert">{t("schemeDetail.downloadError")}</p>}
    </div>
  )
}
