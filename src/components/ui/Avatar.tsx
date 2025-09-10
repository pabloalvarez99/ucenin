import { HTMLAttributes, forwardRef } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

const Avatar = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full',
        className
      )}
      {...props}
    />
  )
)
Avatar.displayName = 'Avatar'

interface AvatarImageProps extends HTMLAttributes<HTMLImageElement> {
  src?: string
  alt?: string
}

const AvatarImage = forwardRef<HTMLDivElement, AvatarImageProps>(
  ({ className, src, alt, ...props }, ref) => (
    <div ref={ref} className={cn('aspect-square h-full w-full relative', className)} {...props}>
      {src && (
        <Image
          src={src}
          alt={alt || 'Avatar'}
          fill
          className="object-cover"
          sizes="40px"
        />
      )}
    </div>
  )
)
AvatarImage.displayName = 'AvatarImage'

interface AvatarFallbackProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

const AvatarFallback = forwardRef<HTMLDivElement, AvatarFallbackProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex h-full w-full items-center justify-center rounded-full bg-gray-100 text-sm font-medium text-gray-600',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
)
AvatarFallback.displayName = 'AvatarFallback'

export { Avatar, AvatarImage, AvatarFallback }