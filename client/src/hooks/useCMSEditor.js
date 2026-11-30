import { useState, useEffect, useRef, useCallback } from 'react'
import { useCMS, EMPTY_PAGE_DATA } from '../context/CMSContext'

function normalizeValue(raw, normalize) {
  const base = raw || {}
  return normalize ? normalize(base) : base
}

/**
 * Shared state/save/reset hook for Admin CMS editors.
 * Keeps draft form state synced with async database loads until edited locally.
 */
export function useCMSEditor(pageKey, normalize) {
  const { cms, updatePage, resetPage } = useCMS()

  const [formData, setFormDataState] = useState(() =>
    normalizeValue(cms[pageKey] || EMPTY_PAGE_DATA[pageKey], normalize)
  )
  const [saveMessage, setSaveMessage] = useState('')
  const [saveError, setSaveError] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [confirmDialog, setConfirmDialog] = useState(null)

  const isDirtyRef = useRef(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (isDirtyRef.current) return
    setFormDataState(
      normalizeValue(cms[pageKey] || EMPTY_PAGE_DATA[pageKey], normalize)
    )
  }, [cms, pageKey, normalize])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const flashSuccess = useCallback((message) => {
    setSaveError('')
    setSaveMessage(message)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setSaveMessage(''), 3200)
  }, [])

  const setFormData = useCallback((updater) => {
    isDirtyRef.current = true
    setFormDataState(updater)
  }, [])

  const saveContent = useCallback(
    async (dataToSave, successText = 'Changes saved successfully.') => {
      setIsSaving(true)
      setSaveError('')
      try {
        await updatePage(pageKey, dataToSave)
        isDirtyRef.current = false
        flashSuccess(successText)
        return true
      } catch (err) {
        setSaveMessage('')
        setSaveError(err?.message || 'Failed to save changes to database.')
        return false
      } finally {
        setIsSaving(false)
      }
    },
    [pageKey, updatePage, flashSuccess]
  )

  const requestReset = useCallback(
    ({ title, message, confirmLabel = 'Clear Page', successText = 'Page content cleared.' }) => {
      setConfirmDialog({
        title,
        message,
        confirmLabel,
        onConfirm: async () => {
          setIsSaving(true)
          setSaveError('')
          try {
            await resetPage(pageKey)
            isDirtyRef.current = false
            setFormDataState(normalizeValue(EMPTY_PAGE_DATA[pageKey], normalize))
            setConfirmDialog(null)
            flashSuccess(successText)
          } catch (err) {
            setConfirmDialog(null)
            setSaveError(err?.message || 'Failed to reset page content.')
          } finally {
            setIsSaving(false)
          }
        },
      })
    },
    [pageKey, resetPage, normalize, flashSuccess]
  )

  return {
    cms,
    formData,
    setFormData,
    isSaving,
    saveSuccess: Boolean(saveMessage),
    saveMessage,
    saveError,
    setSaveError,
    saveContent,
    requestReset,
    confirmDialog,
    setConfirmDialog,
  }
}
