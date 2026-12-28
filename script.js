document.addEventListener('DOMContentLoaded' , () => {

   const productList = document.getElementById('product-list');
   const cartItems = document.getElementById('cart-items');
   const totalPrice = document.getElementById('total-price');
   const clearButton = document.getElementById('clear-cart-btn');
   const checkoutButton = document.getElementById('checkout-btn');

   let cart = JSON.parse(localStorage.getItem('item')) || [] ;

   const saveItem = () => {
     localStorage.setItem('item',JSON.stringify(cart));
   }

   const addCart = (productId) => {
      const existingID = cart.find((item) => item.id === productId);
      if(existingID){
        existingID.quantity +=1;
      } else{
        const product = products.find((p) => p.id === productId);
        if(product){
          cart.push({...product,quantity:1});
        }
      }
      saveItem();
   }

   const increaseQauntity = (productId) => {
    const items = cart.find ((item) => item.id === productId);
  if(items) {
    items.quantity += 1;
    saveItem();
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
  }
 }

   const removeItem = (productId) => {
     cart = cart.filter((item) => item.id !== productId);
     saveItem();
 }

   const clearCart = () => {
    cart = [];
    saveItem();
 }

    const calculateTotal = () => {
    return cart.reduce((total,item) => total + (item.price * item.quantity),0);
 }

 const renderProducts = () => {
    productList.innerHTML = products
      .map(
        (product) => `
        <div class="product-card">
          <h3>${product.name}</h3>
          <p class="price">Price: $${product.price.toFixed(2)}</p>
          <button class="add-btn" data-id="${product.id}">Add to cart</button>
        </div>
      `
      )
      .join('');
  };
 renderProducts();
});
