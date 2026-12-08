import { useState } from 'react'
import type { CSSProperties } from 'react'
import type { ImageAsset, ImagePath } from '../../types/media'
import { Ornament } from './Ornament'

type AssetImageProps = {
  asset: ImageAsset
  width: number
  height: number
  className?: string
  aspectRatio?: CSSProperties['aspectRatio']
  objectFit?: CSSProperties['objectFit']
  objectPosition?: CSSProperties['objectPosition']
  loading?: 'lazy' | 'eager'
  priority?: boolean
  fetchPriority?: 'high' | 'low' | 'auto'
  sizes?: string
  onReady?: () => void
  onFailure?: () => void
}

function imageUrl(path: ImagePath) {
  return `${import.meta.env.BASE_URL}images/${path}`
}

export function AssetImage(props: AssetImageProps) {
  const { asset } = props
  const sourceKey = asset.status === 'available'
    ? [asset.path, ...asset.variants?.map(({ path, width }) => `${path} ${width}w`) ?? []].join(',')
    : ''
  return <ImageFrame key={sourceKey} {...props} />
}

function ImageFrame({
  asset, width, height, className, aspectRatio = `${width} / ${height}`,
  objectFit = 'cover', objectPosition = 'center', loading = 'lazy', priority = false, fetchPriority, sizes, onReady, onFailure,
}: AssetImageProps) {
  const [failed, setFailed] = useState(false)
  const showImage = asset.status === 'available' && !failed

  return (
    <div className={['asset-image', className].filter(Boolean).join(' ')} style={{ aspectRatio }}>
      {showImage ? (
        <img
          src={imageUrl(asset.path)}
          srcSet={asset.variants?.map(({ path, width }) => `${imageUrl(path)} ${width}w`).join(', ')}
          sizes={sizes}
          alt={asset.alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : loading}
          fetchPriority={priority ? 'high' : fetchPriority}
          decoding="async"
          style={{ objectFit, objectPosition }}
          onLoad={onReady}
          onError={() => {
            setFailed(true)
            onFailure?.()
          }}
        />
      ) : (
        <div className="asset-image-placeholder">
          <Ornament />
          {failed && asset.alt && <span className="sr-only">{asset.alt}</span>}
          <span>{failed ? 'Imagem indisponível' : 'Fotografia pendente'}</span>
        </div>
      )}
    </div>
  )
}
