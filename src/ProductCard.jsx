import { useState } from 'react'
import './ProductCard.css'

function ProductCard({ product, onAddToWishlist, isInWishlist, onRemove }) {
  const [showWishlistMenu, setShowWishlistMenu] = useState(false)

  const handleAddToWishlist = (wishlistType) => {
    onAddToWishlist(product.id, wishlistType)
    setShowWishlistMenu(false)
  }

  return (
    <div className="product-card">
      <img 
        src={product.imageUrl} 
        alt={product.name} 
        className="product-image"
      />
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          {isInWishlist ? (
            <button 
              className="remove-from-wishlist-btn"
              onClick={onRemove}
            >
              Remove
            </button>
          ) : (
            <div className="wishlist-button-container">
              <button 
                className="add-to-wishlist-btn"
                onClick={() => setShowWishlistMenu(!showWishlistMenu)}
              >
                Add to Wishlist
              </button>
              {showWishlistMenu && (
                <div className="wishlist-menu">
                  <button 
                    className="wishlist-menu-item"
                    onClick={() => handleAddToWishlist('primary')}
                  >
                    Primary Wishlist
                  </button>
                  <button 
                    className="wishlist-menu-item"
                    onClick={() => handleAddToWishlist('secondary')}
                  >
                    Secondary Wishlist
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductCard
