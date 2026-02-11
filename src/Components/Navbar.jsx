import { Link } from 'react-router-dom'
const Navbar = () => {

  return (
    <div className='flex gap-4 bg-gray-300 p-4'>

        <h1 className="navbar">Harshit Navbar</h1>
        <Link className="text-lg font-bold" to= "/"> Home</Link>  {/* The Link component from react-router-dom is used to create navigation links in a React application. It allows you to navigate to different routes defined in your application without causing a full page reload. The to prop specifies the path to navigate to when the link is clicked. In this case, clicking on the "Home" link will navigate the user to the root path ("/") of the application. */}
        <Link className="nav-link text-lg font-bold" to= "/about" >About</Link>
        <Link className="nav-link text-lg font-bold" to= "/contact" >Contact</Link>
      
    </div>
  )
}

export default Navbar