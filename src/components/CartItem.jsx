import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function CartItem({ item }) {
  const { removeFromCart } = useContext(CartContext)

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} width="100" />

      <div>
        <h3>{item.title}</h3>
        <p>₹{item.price}</p>
      </div>

      <button onClick={() => removeFromCart(item.id)}>
        Remove
      </button>
    </div>
  )
}

export default CartItem