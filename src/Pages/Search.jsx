import { useParams } from 'react-router-dom'
const Search = () => {
    const params = useParams()  // useParams is a hook provided by react-router-dom to access the parameters of the current route. It returns an object containing key-value pairs of the dynamic segments in the URL. In this case, we can access the :id parameter defined in the route /search/:id using params.id.
  return (
    <div>
        <h1> Search Page for ID: {params.id}</h1> 
    </div>
  )
}

export default Search