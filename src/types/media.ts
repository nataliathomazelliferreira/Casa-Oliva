export type ImagePath = `${'branding' | 'cinematic' | 'menu' | 'restaurant'}/${string}`

type ImageMetadata = { path: ImagePath; alt: string }

export type ImageAsset = ImageMetadata & (
  | { status: 'pending' }
  | { status: 'available'; variants?: readonly { path: ImagePath; width: number }[] }
)

export type Photograph = Extract<ImageAsset, { status: 'available' }> & { width: number; height: number }
