const products = [
  {
    id: "1",
    title: "Sartén Antiadherente",
    price: 12000,
    category: "cocina",
    description: "Sartén ideal para cocinar sin que se pegue."
  },
  {
    id: "2",
    title: "Cuchillo Chef",
    price: 8000,
    category: "cocina",
    description: "Cuchillo profesional para cortes precisos."
  },
  {
    id: "3",
    title: "Auriculares Bluetooth",
    price: 15000,
    category: "electronica",
    description: "Auriculares inalámbricos con buena batería."
  },
  {
    id: "4",
    title: "Mouse Gamer",
    price: 10000,
    category: "electronica",
    description: "Mouse con DPI ajustable y luces RGB."
  }
]

export function getProducts(categoryId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!categoryId) {
        resolve(products)
      } else {
        resolve(products.filter((p) => p.category === categoryId))
      }
    }, 800)
  })
}

export function getProductById(itemId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = products.find((p) => p.id === itemId)
      product ? resolve(product) : reject("Producto no encontrado")
    }, 800)
  })
}

