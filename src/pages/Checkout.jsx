import React from 'react'
import { useSelector } from 'react-redux'

const Checkout = () => {
  const { products = [] } = useSelector(state => state.cart)

  const totalAmount = products.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <div className="min-h-screen bg-gray-100 px-4 md:px-16 py-8">
      <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">Checkout</h2>

        {products.map(item => (
          <div
            key={item.id}
            className="flex justify-between border-b py-3"
          >
            <p>{item.name} × {item.quantity}</p>
            <p>${(item.price * item.quantity).toFixed(2)}</p>
          </div>
        ))}

        <div className="flex justify-between mt-6 text-xl font-semibold">
          <span>Total</span>
          <span>${totalAmount.toFixed(2)}</span>
        </div>

        <button className="w-full mt-6 bg-black text-white py-3 rounded-lg hover:bg-gray-800">
          Place Order
        </button>
      </div>
    </div>
  )
}

export default Checkout
