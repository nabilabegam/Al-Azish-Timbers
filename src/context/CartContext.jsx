import React, { createContext, useContext, useEffect, useReducer } from 'react'

const CartStateContext = createContext()
const CartDispatchContext = createContext()

const initialState = {
  items: JSON.parse(localStorage.getItem('wc_cart') || '[]'),
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find(i => i.id === action.item.id)
      let items
      if (existing) {
        items = state.items.map(i => i.id === action.item.id ? { ...i, qty: i.qty + action.qty } : i)
      } else {
        items = [...state.items, { ...action.item, qty: action.qty }]
      }
      return { ...state, items }
    }
    case 'REMOVE': {
      const items = state.items.filter(i => i.id !== action.id)
      return { ...state, items }
    }
    case 'UPDATE_QTY': {
      const items = state.items.map(i => i.id === action.id ? { ...i, qty: action.qty } : i)
      return { ...state, items }
    }
    case 'CLEAR':
      return { ...state, items: [] }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    localStorage.setItem('wc_cart', JSON.stringify(state.items))
  }, [state.items])

  return (
    <CartDispatchContext.Provider value={dispatch}>
      <CartStateContext.Provider value={state}>{children}</CartStateContext.Provider>
    </CartDispatchContext.Provider>
  )
}

export function useCart() {
  const state = useContext(CartStateContext)
  const dispatch = useContext(CartDispatchContext)
  if (state === undefined || dispatch === undefined) {
    throw new Error('useCart must be used within CartProvider')
  }
  const addToCart = (item, qty = 1) => dispatch({ type: 'ADD', item, qty })
  const remove = id => dispatch({ type: 'REMOVE', id })
  const updateQty = (id, qty) => dispatch({ type: 'UPDATE_QTY', id, qty })
  const clear = () => dispatch({ type: 'CLEAR' })
  return { items: state.items, addToCart, remove, updateQty, clear }
}

export default CartProvider
