import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import WhatsAppFloat from '../components/layout/WhatsAppFloat.jsx'
import CanonicalLink from '../components/layout/CanonicalLink.jsx'
import { Outlet } from 'react-router-dom'

function MainLayout() {
  return (
    <>
      <CanonicalLink />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}

export default MainLayout
