import { useState, useEffect } from 'react'
import { products } from './products'
import ProductGrid from './ProductGrid'
import Wishlist from './Wishlist'
import './App.css'

const STORAGE_KEYS = {
  PRIMARY: 'wishlist-primary',
  SECONDARY: 'wishlist-secondary',
  MERGED: 'wishlist-merged'
}

function App() {
  const [primaryWishlist, setPrimaryWishlist] = useState([])
  const [secondaryWishlist, setSecondaryWishlist] = useState([])
  const [mergedWishlist, setMergedWishlist] = useState([])
  const [activeView, setActiveView] = useState('catalog')
  const [activeWishlist, setActiveWishlist] = useState('primary')

  // Load wishlists from localStorage on startup
  useEffect(() => {
    const savedPrimary = localStorage.getItem(STORAGE_KEYS.PRIMARY)
    const savedSecondary = localStorage.getItem(STORAGE_KEYS.SECONDARY)
    const savedMerged = localStorage.getItem(STORAGE_KEYS.MERGED)

    if (savedPrimary !== null) {
      setPrimaryWishlist(JSON.parse(savedPrimary))
    }
    if (savedSecondary !== null) {
      setSecondaryWishlist(JSON.parse(savedSecondary))
    }
    if (savedMerged !== null) {
      setMergedWishlist(JSON.parse(savedMerged))
    }
  }, [])

  // Save primary wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRIMARY, JSON.stringify(primaryWishlist))
  }, [primaryWishlist])

  // Save secondary wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SECONDARY, JSON.stringify(secondaryWishlist))
  }, [secondaryWishlist])

  // Save merged wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MERGED, JSON.stringify(mergedWishlist))
  }, [mergedWishlist])

  const addToWishlist = (productId, wishlistType) => {
    const setWishlist = wishlistType === 'primary' ? setPrimaryWishlist : setSecondaryWishlist
    const currentWishlist = wishlistType === 'primary' ? primaryWishlist : secondaryWishlist

    // Prevent duplicates
    if (currentWishlist.includes(productId)) {
      return false
    }

    setWishlist([...currentWishlist, productId])
    return true
  }

  const removeFromWishlist = (productId, wishlistType) => {
    const setWishlist = wishlistType === 'primary' ? setPrimaryWishlist : setSecondaryWishlist
    const currentWishlist = wishlistType === 'primary' ? primaryWishlist : secondaryWishlist

    setWishlist(currentWishlist.filter(id => id !== productId))
  }

  const mergeWishlists = () => {
    // Start with all items from Primary Wishlist (preserving order)
    const merged = [...primaryWishlist]

    // Iterate through Secondary Wishlist
    // Append only products whose productId does not already exist in the merged wishlist
    secondaryWishlist.forEach(productId => {
      if (!merged.includes(productId)) {
        merged.push(productId)
      }
    })

    // Set the new merged wishlist (does not modify original wishlists)
    setMergedWishlist(merged)
    setActiveView('wishlist')
    setActiveWishlist('merged')
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Product Catalog</h1>
        <nav className="nav-tabs">
          <button
            className={`nav-tab ${activeView === 'catalog' ? 'active' : ''}`}
            onClick={() => setActiveView('catalog')}
          >
            Catalog
          </button>
          <button
            className={`nav-tab ${activeView === 'wishlist' ? 'active' : ''}`}
            onClick={() => setActiveView('wishlist')}
          >
            Wishlists
          </button>
        </nav>
      </header>
      <main className="app-main">
        {activeView === 'catalog' ? (
          <ProductGrid 
            products={products} 
            onAddToWishlist={addToWishlist}
          />
        ) : (
          <div className="wishlist-container">
            <div className="wishlist-header">
              <div className="wishlist-selector">
                <button
                  className={`wishlist-tab ${activeWishlist === 'primary' ? 'active' : ''}`}
                  onClick={() => setActiveWishlist('primary')}
                >
                  Primary Wishlist ({primaryWishlist.length})
                </button>
                <button
                  className={`wishlist-tab ${activeWishlist === 'secondary' ? 'active' : ''}`}
                  onClick={() => setActiveWishlist('secondary')}
                >
                  Secondary Wishlist ({secondaryWishlist.length})
                </button>
                {mergedWishlist.length > 0 && (
                  <button
                    className={`wishlist-tab ${activeWishlist === 'merged' ? 'active' : ''}`}
                    onClick={() => setActiveWishlist('merged')}
                  >
                    Merged Wishlist ({mergedWishlist.length})
                  </button>
                )}
              </div>
              {activeWishlist !== 'merged' && (
                <button 
                  className="merge-button"
                  onClick={mergeWishlists}
                  disabled={primaryWishlist.length === 0 && secondaryWishlist.length === 0}
                >
                  Merge Wishlists
                </button>
              )}
            </div>
            <Wishlist
              products={products}
              wishlistItems={
                activeWishlist === 'primary' ? primaryWishlist :
                activeWishlist === 'secondary' ? secondaryWishlist :
                mergedWishlist
              }
              wishlistType={activeWishlist}
              onRemove={activeWishlist === 'merged' ? null : removeFromWishlist}
            />
          </div>
        )}
      </main>
    </div>
  )
}

export default App
