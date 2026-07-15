import ProductCard from './ProductCard'
import './ProductGrid.css'

function ProductGrid({ products, onAddToWishlist }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product}
          onAddToWishlist={onAddToWishlist}
        />
      ))}
    </div>
  )
}

export default ProductGrid
