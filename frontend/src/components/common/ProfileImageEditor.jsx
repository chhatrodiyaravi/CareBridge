import { useRef, useState } from 'react'
import toast from 'react-hot-toast'
import Avatar from '../ui/Avatar.jsx'
import Button from '../ui/Button.jsx'

const maxFileSize = 5 * 1024 * 1024
const acceptedTypes = ['image/jpeg', 'image/png', 'image/webp']

function ProfileImageEditor({ name, imageUrl, onUpload, onDelete }) {
  const inputRef = useRef(null)
  const [busy, setBusy] = useState(false)

  async function handleUpload(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!acceptedTypes.includes(file.type) || file.size > maxFileSize) {
      toast.error('Choose a JPEG, PNG, or WebP image up to 5 MB.')
      return
    }

    setBusy(true)
    try {
      await onUpload(file)
      toast.success('Profile image updated.')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setBusy(false)
    }
  }

  async function handleDelete() {
    setBusy(true)
    try {
      await onDelete()
      toast.success('Profile image removed.')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar name={name} src={imageUrl} size="xl" />
      <div className="flex flex-wrap gap-2">
        <input
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={handleUpload}
          ref={inputRef}
          type="file"
        />
        <Button
          disabled={busy}
          loading={busy}
          loadingLabel="Uploading"
          onClick={() => inputRef.current?.click()}
          type="button"
          variant="outline"
        >
          Choose image
        </Button>
        {imageUrl && (
          <Button
            disabled={busy}
            onClick={handleDelete}
            type="button"
            variant="outline"
          >
            Remove image
          </Button>
        )}
      </div>
    </div>
  )
}

export default ProfileImageEditor
