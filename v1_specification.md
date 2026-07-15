

# **V1 Specification — E-commerce Storefront with Wishlist Merge**

## **1\. Problem Understanding**

Build a minimal e-commerce storefront where users can:

* Browse a list of products  
* Add/remove products from a wishlist  
* View their wishlist  
* Persist wishlist data between sessions  
* Merge two separate wishlists into a new merged wishlist

The primary technical requirement is implementing a reliable wishlist merge. Everything else should support demonstrating that functionality.

---

# **2\. Ambiguous Requirements**

The prompt leaves several decisions open:

* Does the storefront require authentication?  
* Is there a shopping cart or checkout?  
* Where do products come from?  
* How is wishlist persistence implemented?  
* What identifies a wishlist?  
* How is a second wishlist created for merging?  
* What should happen when duplicate products exist in both wishlists?  
* Should merge preserve ordering?

These should be resolved with simple, explicit assumptions.

---

# **3\. Assumptions (and why they are reasonable)**

### **Products are static**

Hardcode a small list (10–20 products).

**Reason:** Product management is not the focus.

### **No authentication**

Wishlists are anonymous.

**Reason:** Auth would consume unnecessary implementation time.

### **Each wishlist has a unique ID**

Example:

* Primary wishlist  
* Secondary wishlist (used for merge demo)

**Reason:** Makes merge functionality easy to demonstrate.

### **Products are unique by ID**

A product cannot appear twice in the same wishlist.

**Reason:** Typical wishlist behavior.

### **Merge removes duplicates**

Duplicates are identified by `productId`.

**Reason:** `productId` is the canonical identifier for products.

### **Client-side persistence only**

Use browser Local Storage.

**Reason:** Fastest implementation with no backend.

---

# **4\. MVP Features**

### **Storefront**

* Display products  
* Product name  
* Price  
* Image (optional placeholder)  
* Add to wishlist button

### **Wishlist**

* View wishlist  
* Remove item  
* Display item count

### **Merge**

Ability to:

* Load two wishlists  
* Merge them into a new wishlist  
* Display the merged wishlist without modifying the originals

### **Persistence**

* Wishlists survive page refresh

---

# **5\. Product Data Model**

Product  
\--------  
id  
name  
price  
imageUrl  
description (optional)

Minimal shape sufficient for rendering.

---

# **6\. Wishlist Data Model**

Wishlist  
\---------  
id  
name  
items\[\]

WishlistItem  
\-------------  
productId  
addedAt (optional)

For MVP, storing only `productId` is sufficient. Product details are looked up from the product catalog.

---

# **7\. Wishlist Merge Rules**

When merging **Wishlist A** and **Wishlist B**:

1. Start with all items from Wishlist A.  
2. Preserve the original order of Wishlist A.  
3. Iterate through Wishlist B.  
4. Append only products whose `productId` does not already exist in the merged wishlist.  
5. Remove duplicates using `productId`.  
6. Return a **new merged wishlist**.  
7. **Do not modify Wishlist A or Wishlist B.**

Example:

**Wishlist A**

A  
B  
C

**Wishlist B**

B  
D  
E

**Merged Wishlist**

A  
B  
C  
D  
E

---

# **8\. Persistence Strategy**

Use browser Local Storage.

Suggested keys:

wishlist-primary  
wishlist-secondary  
wishlist-merged

Products remain hardcoded.

On application load:

* Read wishlists  
* Initialize defaults if missing

On every update:

* Save the affected wishlist immediately

---

# **9\. Edge Cases**

* Merge with an empty wishlist  
* Merge into an empty wishlist  
* Both wishlists empty  
* Duplicate products across wishlists  
* Product removed from catalog  
* Refresh after merge  
* Add product already in a wishlist  
* Remove last item  
* Local Storage unavailable (optional in-memory fallback)

---

# **10\. Out of Scope (for the MVP)**

* User authentication  
* Backend/API  
* Database  
* Shopping cart  
* Checkout  
* Inventory  
* Product search  
* Categories  
* Pagination  
* Product reviews  
* Quantity selection  
* Multi-user collaboration  
* Undo merge  
* Advanced conflict resolution

---

# **11\. Implementation Plan (ordered by priority)**

### **Phase 1 — Product Catalog**

* Create static product data  
* Render product grid

### **Phase 2 — Wishlists**

* Create primary and secondary wishlist state  
* Add/remove items  
* Prevent duplicates  
* Display each wishlist

### **Phase 3 — Persistence**

* Load wishlists from Local Storage  
* Save updates automatically  
* Verify refresh behavior

### **Phase 4 — Merge**

* Implement merge logic  
* Preserve first wishlist order  
* Append only unique products from the second wishlist  
* Generate and display a new merged wishlist  
* Leave both source wishlists unchanged  
* Persist the merged wishlist

### **Phase 5 — Polish**

* Empty states  
* Wishlist counts  
* Merge success feedback  
* Basic responsive layout  
* Minor styling improvements

---

## **MVP Success Criteria**

A reviewer should be able to:

1. Browse a small catalog of products.  
2. Add and remove products from two independent wishlists.  
3. Refresh the page and see all wishlists preserved.  
4. Merge the two wishlists into a new merged wishlist.  
5. Verify that:  
   * duplicates are removed using `productId`,  
   * the first wishlist's order is preserved,  
   * unique items from the second wishlist are appended,  
   * the original wishlists remain unchanged after the merge.

