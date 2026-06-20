import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function Checkout(){
  const { items, clear } = useCart()
  const [form, setForm] = useState({name:'', phone:'', email:'', address:'', city:'', state:'', pincode:'', payment:'COD'})
  const subtotal = items.reduce((s,i)=> s + i.price * i.qty, 0)
  const delivery = subtotal > 20000 ? 0 : 250
  const total = subtotal + delivery
  const submit = (e)=>{
    e.preventDefault()
    alert('Order placed — demo only')
    clear()
  }
  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <h2 className="font-serif text-2xl text-wood">Checkout</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <form onSubmit={submit} className="space-y-3">
          <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full Name" className="w-full border px-3 py-2 rounded" required />
          <input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Phone" className="w-full border px-3 py-2 rounded" required />
          <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" className="w-full border px-3 py-2 rounded" required />
          <input value={form.address} onChange={e=>setForm({...form,address:e.target.value})} placeholder="Address" className="w-full border px-3 py-2 rounded" required />
          <div className="flex gap-3"><input value={form.city} onChange={e=>setForm({...form,city:e.target.value})} placeholder="City" className="w-full border px-3 py-2 rounded" /><input value={form.state} onChange={e=>setForm({...form,state:e.target.value})} placeholder="State" className="w-36 border px-3 py-2 rounded" /></div>
          <input value={form.pincode} onChange={e=>setForm({...form,pincode:e.target.value})} placeholder="Pincode" className="w-full border px-3 py-2 rounded" />
          <select value={form.payment} onChange={e=>setForm({...form,payment:e.target.value})} className="w-full border px-3 py-2 rounded">
            <option>COD</option>
            <option>UPI</option>
            <option>Card</option>
          </select>
          <button type="submit" className="bg-wood text-cream px-4 py-2 rounded">Place Order</button>
        </form>
        <aside className="p-4 border rounded">
          <h3 className="font-medium">Order Summary</h3>
          <div className="mt-4">Items: {items.length}</div>
          <div>Subtotal: ₹{subtotal}</div>
          <div>Delivery: ₹{delivery}</div>
          <div className="mt-3 text-lg font-semibold">Total: ₹{total}</div>
        </aside>
      </div>
    </main>
  )
}
