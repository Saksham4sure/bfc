import { useRef, useState } from 'react'
import { Upload, Link2, Loader2, X, Image as ImageIcon } from 'lucide-react'
import { uploadImageToCloudinary } from '../../services/upload'
import { useSnackbar } from '../../context/SnackbarContext'

export default function ImageUploadField({
  label = 'Image',
  value = '',
  onChange,
  folder = 'bright-future/cms',
  required = false,
  placeholder = 'https://... or /images/...',
  helperText = '',
  compact = false,
}) {
  const fileInputRef = useRef(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [previewError, setPreviewError] = useState(false)
  const { showSuccess, showError } = useSnackbar()

  const handleFile = async (file) => {
    if (!file || isUploading) return
    setIsUploading(true)
    setPreviewError(false)

    try {
      const result = await uploadImageToCloudinary(file, { folder })
      onChange?.(result.url)
      showSuccess('Image uploaded to Cloudinary.', {
        eyebrow: 'Media · Cloudinary',
      })
    } catch (err) {
      showError(err?.message || 'Failed to upload image to Cloudinary.', {
        eyebrow: 'Upload Failed',
      })
    } finally {
      setIsUploading(false)
    }
  }

  const handleFileInputChange = (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (file) handleFile(file)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer?.files?.[0]
    if (file) handleFile(file)
  }

  const hasValue = Boolean(value && String(value).trim())

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between gap-2">
          <label className="block text-[11px] font-semibold text-zinc-700 uppercase">
            {label}
          </label>
          {hasValue && (
            <button
              type="button"
              onClick={() => {
                setPreviewError(false)
                onChange?.('')
              }}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 hover:text-red-600 transition-colors cursor-pointer"
            >
              <X className="w-3 h-3" />
              <span>Clear</span>
            </button>
          )}
        </div>
      )}

      {/* URL Input + Upload Trigger */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <div className="relative grow">
          <Link2 className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            required={required}
            value={value || ''}
            onChange={(e) => {
              setPreviewError(false)
              onChange?.(e.target.value)
            }}
            placeholder={placeholder}
            className="w-full pl-8 pr-3 py-1.5 border border-zinc-200 rounded-lg text-xs font-mono bg-white focus:outline-none focus:border-zinc-500"
          />
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
          onChange={handleFileInputChange}
          className="hidden"
        />

        <button
          type="button"
          disabled={isUploading}
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#091326] hover:bg-[#1B4B3A] disabled:opacity-60 text-[#FBF9F4] text-xs font-semibold transition-colors cursor-pointer shrink-0 border border-[#AD8944]/40"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C8A45D]" />
              <span>Uploading...</span>
            </>
          ) : (
            <>
              <Upload className="w-3.5 h-3.5 text-[#C8A45D]" />
              <span>Upload Image</span>
            </>
          )}
        </button>
      </div>

      {/* Dropzone / Thumbnail Preview */}
      <div
        onDragOver={(e) => {
          e.preventDefault()
          if (!isDragging) setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`rounded-lg border transition-colors ${
          isDragging
            ? 'border-[#AD8944] bg-[#F3EDE0]/70'
            : hasValue
            ? 'border-zinc-200 bg-zinc-50/70'
            : 'border-dashed border-zinc-200 bg-zinc-50/50 hover:border-zinc-300'
        } ${compact ? 'p-2' : 'p-2.5'}`}
      >
        {hasValue ? (
          <div className="flex items-center gap-3">
            <div
              className={`${
                compact ? 'w-12 h-9' : 'w-16 h-12'
              } rounded border border-zinc-200 bg-zinc-900 overflow-hidden shrink-0 flex items-center justify-center`}
            >
              {!previewError ? (
                <img
                  src={value}
                  alt="Preview"
                  onError={() => setPreviewError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <ImageIcon className="w-4 h-4 text-zinc-400" />
              )}
            </div>
            <div className="min-w-0 grow">
              <div className="text-[11px] font-medium text-zinc-700 truncate">
                {previewError ? 'Preview unavailable for this URL' : 'Image ready'}
              </div>
              <div className="text-[10px] font-mono text-zinc-400 truncate">
                {value}
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={isUploading}
            onClick={() => fileInputRef.current?.click()}
            className="w-full flex items-center justify-center gap-2 py-1 text-[11px] text-zinc-500 hover:text-zinc-800 cursor-pointer"
          >
            <ImageIcon className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <span>
              {isUploading
                ? 'Uploading image to Cloudinary...'
                : 'Drop an image here or click to upload from device (JPG, PNG, WEBP, GIF)'}
            </span>
          </button>
        )}
      </div>

      {helperText && (
        <p className="text-[11px] text-zinc-500 leading-relaxed">{helperText}</p>
      )}
    </div>
  )
}
