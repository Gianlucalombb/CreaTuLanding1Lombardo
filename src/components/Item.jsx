import { Link } from "react-router-dom"

function Item({ product }) {
  return (
    <li>
      <Link to={`/item/${product.id}`}>
        {product.title} - ${product.price}
      </Link>
    </li>
  )
}

export default Item
