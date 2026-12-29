document.addEventListener('DOMContentLoaded' , () => {

   const productList = document.getElementById('product-list');
   const cartItems = document.getElementById('cart-items');
   const totalPrice = document.getElementById('total-price');
   const clearButton = document.getElementById('clear-cart-btn');
   const checkoutButton = document.getElementById('checkout-btn');

   let cart = JSON.parse(localStorage.getItem('item')) || [];

   const saveItem = () => {
    localStorage.setItem('item',JSON.stringify(cart));
   }

   const addCart = (productId) => {
    const existingProduct = cart.find((item) => item.id === productId);
     if(existingProduct){
      existingProduct.quantity += 1;
     } else {
      const product = products.find((p) => p.id === productId);
       if(product){
        cart.push({...product,quantity:1})
       }
     }
     saveItem();
     renderCart();
   }
 
   const increaseQauntity = (productId) => {
    const items = cart.find ((item) => item.id === productId);
  if(items) {
    items.quantity += 1;
    saveItem();
    renderCart();
  }
 }

   const decreaseQuantity = (productId) => {
    const items = cart.find((item) => item.id === productId);
    if(items){
      items.quantity -= 1;
       if(items.quantity <= 0) {
        removeItem(productId);
        return;
    }
    saveItem();
    renderCart();
  }
 }

   const removeItem = (productId) => {
     cart = cart.filter((item) => item.id !== productId);
     saveItem();
     renderCart();
 }

   const clearCart = () => {
    cart = [];
    saveItem();
    renderCart();
 }

    const calculateTotal = () => {
    return cart.reduce((total,item) => total + (item.price * item.quantity),0);
 }

 const renderProducts = () => {
    productList.innerHTML = products
      .map(
        (product) => `
        <div class="product-card">
          <img src="${product.image}" alt="${product.name}" class="product-img">
          <h3>${product.name}</h3>
          <p class="price">Price: $${product.price.toFixed(2)}</p>
          <button class="add-btn" data-id="${product.id}">Add to cart</button>
        </div>
      `
      )
      .join('');
  };
 renderProducts();

 const renderCart = () => {
   totalPrice.textContent = calculateTotal().toFixed(2);

   if(cart.length === 0) {
      cartItems.innerHTML = `<p class="empty-msg">Your cart is empty.</p>`;
       return;
   }

   cartItems.innerHTML = cart.
    map(
      (item) => `
       <div class="cart-item">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>$${item.price.toFixed(2)} x ${item.quantity} = <strong>$${(item.price * item.quantity).toFixed(2)}</strong></p>
          </div>
          <div class="cart-item-controls">
            <button class="decrease-btn" data-id="${item.id}">-</button>
            <span>${item.quantity}</span>
            <button class="increase-btn" data-id="${item.id}">+</button>
            <button class="remove-btn" data-id="${item.id}">Remove</button>
          </div>
        </div>
   `).join('');
 }
 renderCart();

 productList.addEventListener('click' , (event) => {
  if(event.target.classList.contains('add-btn')){
     const productId = Number(event.target.dataset.id);
      addCart(productId);
  }
 })

 cartItems.addEventListener("click" , (event) => {
   const productId = Number(event.target.dataset.id);
   if(!productId) return;

   if(event.target.classList.contains('increase-btn')){
      increaseQauntity(productId);
   }
    else if(event.target.classList.contains('decrease-btn')){
      decreaseQuantity(productId);
    }
    else if(event.target.classList.contains('remove-btn')){
       removeItem(productId);
    }
 })

 clearButton.addEventListener('click',() => {
   clearCart();
 })

 checkoutButton.addEventListener('click' , () => {
   if(cart.length === 0) {
     alert("Your cart is Empty:");
     return;
   }
    else{
      alert(`Thank you for your purchase! Total payment: $${calculateTotal().toFixed(2)}`)
    }
    clearCart();
 })
});
