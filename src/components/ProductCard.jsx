import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function ProductCard({ product, onAdd }){
  return (
    <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-xl shadow-sm overflow-hidden">
      <Link to={`/products/${product.id}`}>
        <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover transform transition-transform hover:scale-105" />
        </div>
      </Link>
      <div className="p-4">
        <h3 className="font-medium text-wood">{product.name}</h3>
        <p className="text-sm text-gray-600">{product.short}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-lg font-semibold">₹{product.price}</div>
          <button onClick={()=>onAdd?.(product)} className="bg-wood text-cream px-3 py-1 rounded">Add</button>
        </div>
      </div>
    </motion.div>
  )
}
