import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import api from "../../utils/api"

export default function OtpStep({ phone, devOtp, onSuccess, onChangePhone }) {
  const { t } = useTranslation()
  const [otp, setOtp] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const codeField = useRef(null)

  useEffect(() => {
    codeField.current?.focus({ preventScroll: true })
  }, [])

  async function verify(event) {
    event.preventDefault()
    if (!/^\d{6}$/.test(otp)) {
      setError(t("auth.invalidOtp"))
      return
    }

    setLoading(true)
    setError("")
    try {
      const { data } = await api.post("/auth/verify-otp", { mobile: phone, otp })
      localStorage.setItem("token", data.token)
      onSuccess(data.token)
    } catch (err) {
      setError(err.response?.data?.message || t("auth.invalidOtp"))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={verify} className="kc-auth-fields">
      <div className="kc-otp-destination">
        <p>{t("auth.mobileNumber")} <bdi>+91 {phone}</bdi></p>
        <button type="button" className="kc-text-link" onClick={onChangePhone} disabled={loading}>
          {t("auth.changePhone")}
        </button>
      </div>
      {devOtp && <p className="kc-demo-otp">{t("auth.demoOtp")} <strong>{devOtp}</strong></p>}
      <label htmlFor="login-otp">{t("auth.otpLabel")}</label>
      <input
        id="login-otp"
        ref={codeField}
        className="kc-otp-input"
        value={otp}
        autoComplete="one-time-code"
        inputMode="numeric"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "otp-error" : undefined}
        onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
      />
      {error && <p className="text-red-700 text-sm" id="otp-error" role="alert">{error}</p>}
      <button type="submit" disabled={loading} className="kc-button">{t(loading ? "auth.verifying" : "auth.verifyOtp")}</button>
    </form>
  )
}
