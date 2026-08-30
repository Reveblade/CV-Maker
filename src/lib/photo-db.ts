import { del, get, set } from 'idb-keyval'

const KEY = 'reve-cv-photo'

export async function savePhoto(dataUrl: string): Promise<void> {
  await set(KEY, dataUrl)
}

export async function loadPhoto(): Promise<string | null> {
  const value = await get(KEY)
  return typeof value === 'string' ? value : null
}

export async function clearPhoto(): Promise<void> {
  await del(KEY)
}

/** Center-crop to a square and downscale for storage. */
export function cropToSquareDataUrl(file: File, size = 640): Promise<string> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    const url = URL.createObjectURL(file)
    image.onload = () => {
      URL.revokeObjectURL(url)
      const side = Math.min(image.width, image.height)
      const sx = (image.width - side) / 2
      const sy = (image.height - side) / 2
      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        reject(new Error('canvas'))
        return
      }
      ctx.drawImage(image, sx, sy, side, side, 0, 0, size, size)
      resolve(canvas.toDataURL('image/jpeg', 0.88))
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('image'))
    }
    image.src = url
  })
}
