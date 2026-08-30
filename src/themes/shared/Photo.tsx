type Props = {
  src: string | null
  enabled: boolean
  size: number
  radius?: number
  alt: string
}

export function Photo({ src, enabled, size, radius = 2, alt }: Props) {
  if (!enabled) return null
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        overflow: 'hidden',
        flexShrink: 0,
        background: '#ddd8d0',
      }}
    >
      {src ? (
        <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'grid',
            placeItems: 'center',
            fontSize: 10,
            color: '#8a847c',
          }}
        />
      )}
    </div>
  )
}
