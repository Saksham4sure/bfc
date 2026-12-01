import { createContext, useCallback, useContext, useState } from 'react'
import SnackbarViewport from '../components/common/SnackbarViewport'

const SnackbarContext = createContext(null)

const MAX_SNACKBARS = 4

export function SnackbarProvider({ children }) {
  const [items, setItems] = useState([])

  const dismissSnackbar = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const notify = useCallback(
    ({ type = 'info', title = '', message = '', eyebrow = '', duration } = {}) => {
      if (!message) return null
      const id = `snk-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      const resolvedDuration =
        typeof duration === 'number' ? duration : type === 'error' ? 5200 : 3800

      setItems((prev) => {
        const next = [
          ...prev,
          {
            id,
            type,
            title,
            message,
            eyebrow,
            duration: resolvedDuration,
          },
        ]
        return next.slice(-MAX_SNACKBARS)
      })

      return id
    },
    []
  )

  const showSuccess = useCallback(
    (message, options = {}) => notify({ ...options, type: 'success', message }),
    [notify]
  )

  const showError = useCallback(
    (message, options = {}) => notify({ ...options, type: 'error', message }),
    [notify]
  )

  const showInfo = useCallback(
    (message, options = {}) => notify({ ...options, type: 'info', message }),
    [notify]
  )

  return (
    <SnackbarContext.Provider
      value={{
        notify,
        showSuccess,
        showError,
        showInfo,
        dismissSnackbar,
      }}
    >
      {children}
      <SnackbarViewport items={items} onDismiss={dismissSnackbar} />
    </SnackbarContext.Provider>
  )
}

export function useSnackbar() {
  const context = useContext(SnackbarContext)
  if (!context) {
    throw new Error('useSnackbar must be used within a SnackbarProvider')
  }
  return context
}

export default SnackbarContext
