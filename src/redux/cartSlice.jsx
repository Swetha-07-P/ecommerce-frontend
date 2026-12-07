// import { createSlice } from "@reduxjs/toolkit";

// const initialState={
//     products:[],
//     totalQuantity: 0,
//     totalPrice:0
// }
// const cartSlice= createSlice({
//     name:'products',
//     initialState,
//     reducers:{
//         addToCart(state,action){
//             const newItem=action.payload;
//             const itemIndex=state.products.find((item)=>item.id===newItem.id)
//             if(itemIndex){
//                 itemIndex.quantity++;
//                 itemIndex.totalPrice +=newItem.price
//             }else{
//                 state.products.push({
//                     id: newItem.id,
//                     name: newItem.name,
//                     price: newItem.price,
//                     quantity:1,
//                     totalPrice: newItem.price,
//                     image: newItem.image
//                 })
//             }
//             state.totalPrice +=newItem.price;
//             state.totalQuantity++;

//         }


//     },
    
// })
// export const {addToCart}=cartSlice.actions
// export default cartSlice.reducer
import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    products: []
  },
  reducers: {
    addToCart: (state, action) => {
      const item = state.products.find(p => p.id === action.payload.id)
      if (item) {
        item.quantity += 1
      } else {
        state.products.push({ ...action.payload, quantity: 1 })
      }
    },

    removeFromCart: (state, action) => {
      state.products = state.products.filter(
        item => item.id !== action.payload
      )
    },

    clearCart: (state) => {
      state.products = []
    }
  }
})

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions
export default cartSlice.reducer
