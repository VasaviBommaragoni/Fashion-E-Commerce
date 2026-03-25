import { useEffect, useState } from "react"
import ProductCard from "../components/ProductCard"
import "../styles/products.css"

function Home() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)

    fetch("https://fakestoreapi.com/products/category/women's clothing")
      .then(res => res.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
  }, [])

  // 🔍 FILTER LOGIC
  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="container">
      <h1>Women Fashion 👗</h1>

      {/* 🔍 SEARCH INPUT */}
      <input
        type="text"
        placeholder="Search dresses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="products-container">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Home