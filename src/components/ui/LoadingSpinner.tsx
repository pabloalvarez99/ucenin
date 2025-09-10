import { cn } from '@/lib/utils'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  color?: 'primary' | 'white' | 'gray'
}

const LoadingSpinner = ({ size = 'md', className, color = 'primary' }: LoadingSpinnerProps) => {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  }

  const colors = {
    primary: 'border-indigo-600',
    white: 'border-white',
    gray: 'border-gray-600'
  }

  return (
    <div
      className={cn(
        'animate-spin rounded-full border-2 border-t-transparent',
        sizes[size],
        colors[color],
        className
      )}
      role="status"
      aria-label="Cargando..."
    >
      <span className="sr-only">Cargando...</span>
    </div>
  )
}

interface LoadingStateProps {
  message?: string
  className?: string
}

const LoadingState = ({ message = 'Cargando...', className }: LoadingStateProps) => {
  return (
    <div className={cn('flex items-center justify-center p-8', className)}>
      <div className="text-center">
        <LoadingSpinner size="lg" className="mx-auto mb-4" />
        <p className="text-gray-500">{message}</p>
      </div>
    </div>
  )
}

export { LoadingSpinner, LoadingState }