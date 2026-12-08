import type { ReactNode } from 'react'
import './PageStub.css'

interface PageStubProps {
  subtitle?: string
  title: string
  description?: string
  children?: ReactNode
}

function PageStub({ subtitle, title, description, children }: PageStubProps) {
  return (
    <section className="page-stub">
      <div className="container">
        {subtitle && <p className="page-stub__route">{subtitle}</p>}
        <h1 className="page-stub__title">{title}</h1>
        {description && <p className="page-stub__desc">{description}</p>}
        {children && <div className="page-stub__body">{children}</div>}
      </div>
    </section>
  )
}

export default PageStub
