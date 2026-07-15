import ProductCard from './ProductCard'
import './Wishlist.css'

function Wishlist({ products, wishlistItems, wishlistType, onRemove }) {
  const wishlistProducts = products.filter(product => 
    wishlistItems.includes(product.id)
  )

  if (wishlistProducts.length === 0) {
    return (
      <div className="empty-wishlist">
        <p>Your wishlist is empty</p>
      </div>
    )
  }

  return (
    <div className="wishlist">
      <div className="wishlist-grid">
        {wishlistProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isInWishlist={true}
            onRemove={() => onRemove(product.id, wishlistType)}
          />
        ))}
      </div>
    </div>
  )
}

export default Wishlist
