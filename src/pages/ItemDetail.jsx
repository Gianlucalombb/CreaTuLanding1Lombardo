import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getProductById } from "../services/mockData"

function ItemDetail() {
  const { itemId } = useParams()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProductById(itemId)
      .then((data) => setProduct(data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false))
  }, [itemId])

  if (loading) return <h2>Cargando detalle...</h2>

  if (!product) return <h2>Producto no encontrado</h2>

  return (
    <div>
      <h2>{product.title}</h2>
      <p>Precio: ${product.price}</p>
      <p>{product.description}</p>
    </div>
  )
}

export default ItemDetail
