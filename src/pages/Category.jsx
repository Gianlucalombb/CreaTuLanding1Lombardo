import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { getProducts } from "../services/mockData"

function Category() {
  const { categoryId } = useParams()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProducts(categoryId)
      .then((data) => setProducts(data))
      .finally(() => setLoading(false))
  }, [categoryId])

  if (loading) return <h2>Cargando categoría...</h2>

  return (
    <div>
      <h2>Categoría: {categoryId}</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <Link to={`/item/${product.id}`}>
              {product.title} - ${product.price}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Category
