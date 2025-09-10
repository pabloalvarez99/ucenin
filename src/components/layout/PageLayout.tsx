import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface PageLayoutProps {
  children: ReactNode
  title?: string
  subtitle?: string
  className?: string
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  centered?: boolean
  padding?: boolean
}

const PageLayout = ({
  children,
  title,
  subtitle,
  className,
  maxWidth = 'lg',
  centered = false,
  padding = true
}: PageLayoutProps) => {
  const maxWidths = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-4xl',
    xl: 'max-w-7xl',
    full: 'max-w-none'
  }

  return (
    <div className={cn('min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100', className)}>
      <div className={cn(
        'mx-auto',
        maxWidths[maxWidth],
        padding && 'px-4 py-12 sm:px-6 lg:px-8',
        centered && 'flex items-center justify-center min-h-screen'
      )}>
        {(title || subtitle) && (
          <div className="text-center mb-8">
            {title && (
              <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-lg text-gray-600">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  )
}

interface AuthLayoutProps {
  children: ReactNode
  title: string
  subtitle?: string
}

const AuthLayout = ({ children, title, subtitle }: AuthLayoutProps) => {
  return (
    <PageLayout centered maxWidth="md" className="bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-sm text-gray-600">
              {subtitle}
            </p>
          )}
          <p className="mt-1 text-center text-xs text-indigo-600 font-medium">
            Solo correos @alumnos.ucn.cl
          </p>
        </div>
        {children}
      </div>
    </PageLayout>
  )
}

export { PageLayout, AuthLayout }