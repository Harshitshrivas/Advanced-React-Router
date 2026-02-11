import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="grow">
         <Outlet />   {/* This is where the matched child route will be rendered */}
      </div>

      <Footer />  {/* Footer will be rendered on every page since it's outside the Outlet */}
    </div>
  )
}

export default Layout