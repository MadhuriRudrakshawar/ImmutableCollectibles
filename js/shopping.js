// shopping.js - Immutable Collectibles Website - Page 3
// By Madhuri Rudrakshawar (Student ID - 22231579) - HDSDEV_JAN23

// Continuous Assessment 2 - Web Design and Client Side Scripting
// /*======== Immutable Collectible Website =========*/

//---------------------------------------------------------------------------------------------------

// Navbar open/close code
const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");

if (bar) {
  bar.addEventListener("click", () => {
    nav.classList.add("active");
  });
}

if (close) {
  close.addEventListener("click", () => {
    nav.classList.remove("active");
  });
}

//---------------------------------------------------------------------------------------------------

// cart

let cartIcon = document.querySelector("#bagIcon");
let cart = document.querySelector(".cart");
let closeCart = document.querySelector("#closeCart");
let totalPrice = document.querySelector('.totalPrice');
const euroString = '€';

//open cart
cartIcon.onclick = () => {
  cart.classList.add("active");
};

//close cart
closeCart.onclick = () => {
  cart.classList.remove("active");
};

//Cart working
if (document.readyState == "loading") {
  document.addEventListener("DOMContentLoaded", ready);
} else {
  ready();
}
//-------------------------------------------------------------------------------------

//making Function
function ready() {

  localStorage.setItem("total", 0);
  var total = localStorage.getItem("total");
// Display total
  totalPrice.textContent =  euroString + total
  // Add to cart
  var addCart = document.getElementsByClassName("addCart");
  for (var i = 0; i < addCart.length; i++) {
    var button = addCart[i];
    button.addEventListener("click", addItemToCartClicked);
  }

 // console.log(addCart.length)

  //buy now
  document
    .getElementsByClassName("btnBuy")[0]
    .addEventListener("click", buyNowButtonClicked);
}

// buy button
function buyNowButtonClicked() {
  alert("Order is placed");
// when order is placed, reset total
  localStorage.setItem("total", 0);
  var total = localStorage.getItem("total");
// display total
  totalPrice.textContent =  euroString + total
  
// remove all items from cart
  var cartContent = document.getElementsByClassName("cartContent")[0];
  while (cartContent.hasChildNodes()) {
    cartContent.removeChild(cartContent.firstChild);
  }
}

//add to cart
function addItemToCartClicked(event) {
  event.preventDefault();
  var button = event.target;
  var shopProducts = button.parentElement;
// add item to cart on click of an element
  var title = shopProducts.getElementsByClassName("productName")[0].innerText;
  console.log(title);
  var price = shopProducts.getElementsByClassName("price")[0].innerText;
  var productImage = shopProducts.getElementsByClassName("productImage")[0].src;

// send title, price and image to cart for adding it into cart
  addProductToCart(title, price, productImage);
  
}

function addProductToCart(title, price, productImage) {
	
// get cart div
  var cartShopBox = document.createElement("div");
  cartShopBox.classList.add("cartBox");

// get cart contents
  var cartItems = document.getElementsByClassName("cartContent")[0];
  var cartItemsNames = cartItems.getElementsByClassName("cartProductTitle");
  
// traverse through all cart items and if input title matches 
// with any of the cart item title, do nothing and return.
  for (var i = 0; i < cartItemsNames.length; i++) {
    if (cartItemsNames[i].innerText === title) {
      alert("Selected Item Is Already In Cart");
      return;
    }
  }

// if title is not in cart, create small section with image, 
// price and quantity in cart for each cart item


  cartShopBox.innerHTML = ` <img src="${productImage}" alt="Cart Image" class="cartImg">
                            <div class = "detailBox" >
                            <div class="cartProductTitle">${title}</div>
                            <div class="cartPrice" real-price="${price}">${price}</div>
                            <input type="number" value="1" min="1" class="cartQuantity">
                            </div>
                            <i class='bx bx-trash cartRemove'></i>`;
  cartItems.append(cartShopBox);
  
  
  let cartRemoveIcon = cartShopBox.querySelector('.cartRemove');
  let cartQuantityInput = cartShopBox.querySelector('.cartQuantity');


// on click of delete icon, remove item from cart
  cartRemoveIcon.addEventListener('click', () => {
		

	  console.log("removing cart item")
	  
	  let cartPriceElement = cartShopBox.querySelector('.cartPrice');
	  let quantity = parseInt(cartQuantityInput.value);
	  
	  let realPriceElement = cartPriceElement.getAttribute("real-price");
	  let realPrice = parseFloat(realPriceElement.replace('€', ''));
		console.log("removing price  "+ realPrice )	
		console.log("quantity " + quantity)
		// Remove the cart item from the container
		cartShopBox.remove();
		// Update the total price
		var total = localStorage.getItem("total");
		total = total - (realPrice * quantity)
		localStorage.setItem("total", total);
		totalPrice.textContent =  euroString + total

		
	});

	getTotal(price);

  
// on change of quantity, update the item price and total price.	
  cartQuantityInput.addEventListener('change', () => {
    // Get the new quantity value
    let newQuantity = parseInt(cartQuantityInput.value);

    // Get the cart item's price
    let cartPriceElement = cartShopBox.querySelector('.cartPrice');
    let cartPrice = parseFloat(cartPriceElement.innerText.replace('€', ''));
	// get the real price of item or price of single item.
	let realPriceElement = cartPriceElement.getAttribute("real-price");
	let realPrice = parseFloat(realPriceElement.replace('€', ''));
	

    // Calculate the new cart item price
    let newCartItemPrice = newQuantity * realPrice;
    cartPriceElement.innerText = euroString + newCartItemPrice;
	
	console.log("cartPrice - "+ cartPrice)
	console.log("newCartItemPrice - "+ newCartItemPrice)
	
	diffPrice = newCartItemPrice - cartPrice;
	console.log("diffPrice - "+ diffPrice)
	// Update the total price
	var total = localStorage.getItem("total");
	total = total - cartPrice + newCartItemPrice
	localStorage.setItem("total", total);
	totalPrice.textContent =  euroString + total
    
  });
  
  
}

// get total
function getTotal(price) {

  // fetch total from local storage
  var total = localStorage.getItem("total");
   console.log(total);
  // add input price to total
  var total = parseFloat(total) + parseFloat(price.replace(/\€/g, ""));
   console.log(total);
  
  // update new total value in local storage
  localStorage.setItem("total", total);
  console.log(total);
  totalPrice.textContent =  euroString + total

}

//----------------------------------------------------------------------------------------------------------------------------------------------------
// product filter coding from W3schools.
//referance- https://www.w3schools.com/howto/howto_js_filter_elements.asp
filterSelection("all");

function filterSelection(c) {
  var x, i;
  x = document.getElementsByClassName("filterDiv");
  if (c == "all") c = "";
  // Add the "show" class (display:block) to the filtered elements, 
  // and remove the "show" class from the elements that are not selected
  for (i = 0; i < x.length; i++) {
    removeFilterClass(x[i], "show");
    if (x[i].className.indexOf(c) > -1) addFilterClass(x[i], "show");
  }
}

// Show filtered elements
function addFilterClass(element, name) {
  var i, arr1, arr2;
  arr1 = element.className.split(" ");
  arr2 = name.split(" ");
  for (i = 0; i < arr2.length; i++) {
    if (arr1.indexOf(arr2[i]) == -1) {
      element.className += " " + arr2[i];
    }
  }
}

// Hide elements that are not selected
function removeFilterClass(element, name) {
  var i, arr1, arr2;
  arr1 = element.className.split(" ");
  arr2 = name.split(" ");
  for (i = 0; i < arr2.length; i++) {
    while (arr1.indexOf(arr2[i]) > -1) {
      arr1.splice(arr1.indexOf(arr2[i]), 1);
    }
  }
  element.className = arr1.join(" ");
}
