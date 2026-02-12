import { useEffect, useState } from "react"
import { getProducts } from "../services/mockData"
import ItemList from "../components/ItemList"

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <h2>Cargando productos...</h2>

  return (
    <div>
      <h2>Catálogo principal</h2>
      <ItemList products={products} />
    </div>
  )
}

export default Home
