import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import CartItem from "../components/CartItem"
import { Link } from "react-router-dom"

function Cart() {
  const { cart } = useContext(CartContext)

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="container">
      <h1>Your Cart 🛒</h1>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map(item => (
            <CartItem key={item.id} item={item} />
          ))}

          <h2>Total: ₹{total.toFixed(2)}</h2>

          <Link to="/checkout">
            <button>Proceed to Checkout</button>
          </Link>
        </>
      )}
    </div>
  )
}

export default Cart