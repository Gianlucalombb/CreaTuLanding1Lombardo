import { Link } from "react-router-dom"

function NavBar() {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "10px" }}>
      <Link to="/">Inicio</Link>
      <Link to="/category/cocina">Cocina</Link>
      <Link to="/category/electronica">Electrónica</Link>
    </nav>
  )
}

export default NavBar
