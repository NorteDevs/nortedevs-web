import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { siteConfig } from '../../data/siteData.js'

function CanonicalLink() {
  const { pathname } = useLocation()

  useEffect(() => {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '')
    const path = pathname.startsWith(base) ? pathname.slice(base.length) : pathname
    const url = `${siteConfig.siteUrl}${path === '' || path === '/' ? '/' : path}`

    let link = document.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.setAttribute('rel', 'canonical')
      document.head.appendChild(link)
    }
    link.setAttribute('href', url)
  }, [pathname])

  return null
}

export default CanonicalLink
