// // import React from 'react'
// // import { useSelector } from 'react-redux'
// // import emptycart from '../assets/images/emptycart.png'
// // import { FaTrashAlt } from 'react-icons/fa'
// // const Cart = () => {
// //     const cart=useSelector(state=>state.cart)

// //   return (
// //     <div>
// //         {cart.products.length>0 ? 
// //         <div>
// //             <h3>Shopping Cart</h3>
// //             <div>
// //                 <div>
// //                     <div>
// //                         <p>PRODUCTS </p>
// //                         <div>
// //                             <p>PRICE</p>
// //                              <p>QUANTITY</p>
// //                               <p>SUBTOTAL</p>
// //                                <p>REMOVE</p>
// //                         </div>


// //                     </div>
// //                     <div>
// //                         {cart.products.map((product)=>(
// //                             <div>
// //                                 <div>
// //                                     <img src={product.image} alt=""/>
// //                                     <div>
// //                                         <h3>{product.name}</h3>
// //                                     </div>
// //                                 </div>
                            
// //                             <div>
// //                                 <p>${product.price}</p>
// //                                 <div className='flex'>
// //                                     <button>-</button>
// //                                     <p>{product.quantity}</p>
// //                                     <button>+</button>
// //                                 </div>
// //                                 <p>${(product.quantity * product.price).toFixed(2)}</p>
// //                                 <button>
// //                                     <FaTrashAlt/>
// //                                 </button>
// //                             </div>
// //                         </div>
// //                         ))}
// //                     </div>
// //                 </div>
// //             </div>
// //         </div> 
// //         : <div className='flex justify-center'>
// //             <img src={emptycart} alt="" className='h-96'/>
// //         </div>}
// //     </div>
// //   )
// // }

// // export default Cart
// // import React from 'react'
// // import { useSelector } from 'react-redux'
// // import emptycart from '../assets/images/emptycart.png'
// // import { FaTrashAlt } from 'react-icons/fa'

// // const Cart = () => {
// //   const cart = useSelector(state => state.cart);
// //   const[address,setAddress]=useState('main stret,0012')
// //   const[isModelOpen,setIsModelOpen]=useState(false)

// //   return (
// //     <div className="min-h-screen bg-gray-100 px-4 md:px-16 py-8">
// //       {cart?.products?.length > 0 ? (
// //         <div className="bg-white rounded-xl shadow-md p-6">
          
// //           {/* Title */}
// //           <h2 className="text-2xl font-semibold mb-6 border-b pb-4">
// //             Shopping Cart
// //           </h2>

// //           {/* Header */}
// //           <div className="hidden md:grid grid-cols-5 text-gray-500 font-medium mb-4">
// //             <p className="col-span-2">PRODUCT</p>
// //             <p>PRICE</p>
// //             <p>QUANTITY</p>
// //             <p>SUBTOTAL</p>
// //           </div>

// //           {/* Cart Items */}
// //           {cart.products.map(product => (
// //             <div
// //               key={product.id}
// //               className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center border-b py-6"
// //             >
// //               {/* Product */}
// //               <div className="col-span-2 flex items-center gap-4">
// //                 <img
// //                   src={product.image}
// //                   alt={product.name}
// //                   className="h-20 w-20 object-contain border rounded"
// //                 />
// //                 <h3 className="font-semibold">{product.name}</h3>
// //               </div>

// //               {/* Price */}
// //               <p className="font-medium">${product.price}</p>

// //               {/* Quantity */}
// //               <div className="flex items-center gap-3">
// //                 <button className="px-3 py-1 border rounded hover:bg-gray-200">
// //                   −
// //                 </button>
// //                 <span>{product.quantity}</span>
// //                 <button className="px-3 py-1 border rounded hover:bg-gray-200">
// //                   +
// //                 </button>
// //               </div>

// //               {/* Subtotal + Remove */}
// //               <div className="flex items-center justify-between md:justify-start gap-6">
// //                 <p className="font-semibold">
// //                   ${(product.price * product.quantity).toFixed(2)}
// //                 </p>
// //                 <button className="text-red-500 hover:text-red-700">
// //                   <FaTrashAlt />
// //                 </button>
// //               </div>
// //             </div>
// //           ))}

// //           {/* Footer */}
// //           <div className="flex justify-end mt-6">
// //             <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800">
// //               Proceed to Checkout
// //             </button>
// //           </div>
// //         </div>
// //       ) : (
// //         /* Empty Cart */
// //         <div className="flex flex-col items-center justify-center mt-20">
// //           <img src={emptycart} alt="Empty Cart" className="h-72 mb-6" />
// //           <p className="text-gray-500 text-lg">Your cart is empty</p>
// //         </div>
// //       )}
// //     </div>
// //   )
// // }

// // export default Cart
// import React, { useState } from 'react'
// import { useSelector } from 'react-redux'
// import emptycart from '../assets/images/emptycart.png'
// import { FaTrashAlt } from 'react-icons/fa'
// import ChangeAddress from '../components/ChangeAddress'

// const Cart = () => {
//   const cart = useSelector(state => state.cart)

//   const [address, setAddress] = useState('Main Street, 0012')
//   const [isModalOpen, setIsModalOpen] = useState(false)

//   return (
//     <div className="min-h-screen bg-gray-100 px-4 md:px-16 py-8">

//       {/* Address Section */}
//       <div className="bg-white p-4 rounded-lg shadow mb-6 flex justify-between items-center">
//         <p className="text-gray-700">
//           <span className="font-semibold">Delivery Address:</span> {address}
//         </p>
//         <button
//           onClick={() => setIsModalOpen(true)}
//           className="text-sm text-blue-600 hover:underline"
//         >
//           Change
//         </button>
//       </div>

//       {cart?.products?.length > 0 ? (
//         <div className="bg-white rounded-xl shadow-md p-6">
//           <h2 className="text-2xl font-semibold mb-6 border-b pb-4">
//             Shopping Cart
//           </h2>

//           {/* Cart Items */}
//           {cart.products.map(product => (
//             <div
//               key={product.id}
//               className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center border-b py-6"
//             >
//               <div className="col-span-2 flex items-center gap-4">
//                 <img
//                   src={product.image}
//                   alt={product.name}
//                   className="h-20 w-20 object-contain border rounded"
//                 />
//                 <h3 className="font-semibold">{product.name}</h3>
//               </div>

//               <p>${product.price}</p>

//               <p>{product.quantity}</p>

//               <div className="flex items-center gap-4">
//                 <p className="font-semibold">
//                   ${(product.price * product.quantity).toFixed(2)}
//                 </p>
//                 <FaTrashAlt className="text-red-500 cursor-pointer" />
//               </div>
//             </div>
//           ))}

//           <div className="flex justify-end mt-6">
//             <button className="bg-black text-white px-6 py-3 rounded-lg">
//               Proceed to Checkout
//             </button>
//           </div>
//         </div>
//       ) : (
//         <div className="flex flex-col items-center justify-center mt-20">
//           <img src={emptycart} alt="Empty Cart" className="h-72 mb-6" />
//           <p className="text-gray-500 text-lg">Your cart is empty</p>
//         </div>
//       )}

//       {/* Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-lg w-full max-w-md">
//             <h3 className="text-lg font-semibold mb-4">Change Address</h3>
//             <ChangeAddress
//               address={address}
//               setAddress={setAddress}
//               onClose={() => setIsModalOpen(false)}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default Cart
import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import emptycart from '../assets/images/emptycart.png'
import { FaTrashAlt } from 'react-icons/fa'
import ChangeAddress from '../components/ChangeAddress'
import { removeFromCart } from '../redux/cartSlice'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const dispatch = useDispatch()
   const navigate = useNavigate() 
  const { products = [] } = useSelector(state => state.cart)

  const [address, setAddress] = useState('Main Street, 0012')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const totalAmount = products.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <div className="min-h-screen bg-gray-100 px-4 md:px-16 py-8">

      {/* Address Section */}
      <div className="bg-white p-4 rounded-lg shadow mb-6 flex justify-between items-center">
        <p className="text-gray-700">
          <span className="font-semibold">Delivery Address:</span> {address}
        </p>
        <button
          onClick={() => setIsModalOpen(true)}
          className="text-sm text-blue-600 hover:underline"
        >
          Change
        </button>
      </div>

      {products.length > 0 ? (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-6 border-b pb-4">
            Shopping Cart
          </h2>

          {/* Cart Items */}
          {products.map(product => (
            <div
              key={product.id}
              className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center border-b py-6"
            >
              <div className="col-span-2 flex items-center gap-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-20 w-20 object-contain border rounded"
                />
                <h3 className="font-semibold">{product.name}</h3>
              </div>

              <p className="font-medium">${product.price}</p>

              <p className="text-center">Qty: {product.quantity}</p>

              <div className="flex items-center justify-between gap-4">
                <p className="font-semibold">
                  ${(product.price * product.quantity).toFixed(2)}
                </p>
                <FaTrashAlt
                  className="text-red-500 cursor-pointer hover:scale-110 transition"
                  onClick={() => dispatch(removeFromCart(product.id))}
                />
              </div>
            </div>
          ))}

          {/* Total */}
          <div className="flex justify-between items-center mt-6">
            <h3 className="text-xl font-semibold">
              Total: ${totalAmount.toFixed(2)}
            </h3>
            <button 
            onClick={() => navigate('/checkout')}
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800">
              Proceed to Checkout
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center mt-20">
          <img src={emptycart} alt="Empty Cart" className="h-72 mb-6" />
          <p className="text-gray-500 text-lg">Your cart is empty</p>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Change Address</h3>
            <ChangeAddress
              address={address}
              setAddress={setAddress}
              onClose={() => setIsModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
