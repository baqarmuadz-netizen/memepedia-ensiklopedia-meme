'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useI18n } from './providers'

export function ThemeToggle() {
  const { t } = useI18n()
  const [isDark, setIsDark] = useState<boolean | null>(null)

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'))
  }, [])

  function toggle() {
    const root = document.documentElement
    const next = !root.classList.contains('dark')
    root.classList.add('theme-switching')
    root.classList.toggle('dark', next)
    root.classList.toggle('light', !next)
    localStorage.setItem('memepedia-theme', next ? 'dark' : 'light')
    setIsDark(next)
    window.setTimeout(() => root.classList.remove('theme-switching'), 550)
  }

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileTap={{ scale: 0.88 }}
      whileHover={{ scale: 1.06 }}
      aria-label={isDark ? t.common.toLight : t.common.toDark}
      title={isDark ? t.common.toLight : t.common.toDark}
      className="relative flex size-10 items-center justify-center overflow-hidden rounded-full border bg-card text-lg shadow-sm"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark !== null && (
          <motion.span
            key={isDark ? 'sun' : 'moon'}
            initial={{ y: 18, rotate: -90, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: -18, rotate: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
            aria-hidden
          >
            {isDark ? '☀️' : '🌙'}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}
