import { useCallback, useEffect, useRef, useState } from "react"
import { FiSquare, FiVolume2 } from "react-icons/fi"
import { useTranslation } from "react-i18next"

export default function SpeakOnSelect() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language
  const [selection, setSelection] = useState(null)
  const [speechLanguage, setSpeechLanguage] = useState(null)
  const button = useRef(null)
  const speaking = speechLanguage === lang

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel()
    setSpeechLanguage(null)
  }, [])

  useEffect(() => {
    if (!window.speechSynthesis) return

    let frame
    function update(event) {
      if (button.current?.contains(event.target)) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const active = window.getSelection()
        const text = active?.toString().trim()
        if (!text || text.length < 2 || !active.rangeCount) {
          setSelection(null)
          return
        }

        const rect = active.getRangeAt(0).getBoundingClientRect()
        const headerBottom = document.querySelector(".kc-header")?.getBoundingClientRect().bottom ?? 0
        const above = rect.top >= headerBottom + 56
        setSelection({
          text,
          above,
          x: rect.left + rect.width / 2,
          y: above ? rect.top - 8 : Math.min(rect.bottom + 8, window.innerHeight - 56),
        })
      })
    }

    function updateFromKeyboard(event) {
      if (event.shiftKey || ((event.ctrlKey || event.metaKey) && event.key === "a")) update(event)
      if (event.key === "Escape") dismiss(event)
    }

    function dismiss(event) {
      if (event.type === "pointerdown" && button.current?.contains(event.target)) return
      cancelAnimationFrame(frame)
      setSelection(null)
      stop()
    }

    document.addEventListener("mouseup", update)
    document.addEventListener("keyup", updateFromKeyboard)
    document.addEventListener("pointerdown", dismiss)
    window.addEventListener("scroll", dismiss, { passive: true })
    window.addEventListener("resize", dismiss)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("mouseup", update)
      document.removeEventListener("keyup", updateFromKeyboard)
      document.removeEventListener("pointerdown", dismiss)
      window.removeEventListener("scroll", dismiss)
      window.removeEventListener("resize", dismiss)
      window.speechSynthesis.cancel()
    }
  }, [stop])

  useEffect(() => {
    window.speechSynthesis?.cancel()
  }, [lang])

  function speak() {
    if (speaking) {
      stop()
      return
    }

    const utterance = new SpeechSynthesisUtterance(selection.text)
    utterance.lang = ["en", "hi", "mr"].includes(lang) ? lang + "-IN" : lang
    utterance.rate = 0.95
    utterance.onstart = () => setSpeechLanguage(lang)
    utterance.onend = utterance.onerror = () => setSpeechLanguage(null)
    window.speechSynthesis.speak(utterance)
  }

  if (!selection) return null

  return (
    <button
      type="button"
      ref={button}
      className="kc-button kc-read-selection"
      data-above={selection.above}
      style={{ "--selection-x": selection.x + "px", top: selection.y }}
      onMouseDown={(event) => event.preventDefault()}
      onClick={speak}
    >
      {speaking ? <FiSquare aria-hidden="true" /> : <FiVolume2 aria-hidden="true" />}
      {t(speaking ? "speech.stop" : "speech.read")}
    </button>
  )
}
