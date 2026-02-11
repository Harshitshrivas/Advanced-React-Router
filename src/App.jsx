import { createBrowserRouter, RouterProvider } from 'react-router-dom'  
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import NotFound from './Pages/NotFound'
import Login from './Pages/Login'
import Layout from './Components/Layout'
import Search from './Pages/Search'


const App = () => {

  const router = createBrowserRouter([  // Define your routes here

     { path: "/" , element: <Layout />, children:[ // nested routes for layout

       {path: "/", element : <Home />}, // array of route objects
       {path: "/about" , element :<About />},
       {path: "/contact" , element: <Contact />},
       {path: "/search/:id" , element: <Search />},  // dynamic route with parameter :id , to access this parameter in Search component we can use useParams hook from react-router-dom
       {path:"/login" , element: <Login />},
  ]
}, 
       {path: "*" , element: <NotFound />}
  ])

  return (
    <div>

    <RouterProvider router = {router}/>  
  
      
    </div>
    
  )
}

export default App