import { useState } from "react";
import NavBar from "../NavBar/NavBar";
import Footer from "../Footer/Footer";
import { Outlet } from "react-router-dom";

const Root = () => {

const [cart, setCart] = useState([]);
const [wishlist, setWishlist] = useState([]);


const addToCart = (product) =>{
setCart([...cart, product]);
}

const addToWishlist = (product) =>{
setWishlist([...wishlist, product]);
}
const removeFromCart=(id)=>{
 setCart(cart.filter(product => product.product_id !== id))
}
const removeFromWishlist = (id) =>{
setWishlist(wishlist.filter(product => product.product_id !== id))
}

const clearCart = () =>{
setCart([])
}

return (
<div className="max-w-6xl mx-auto">

<NavBar cart={cart} wishlist={wishlist}></NavBar>

<Outlet context={{addToCart, addToWishlist, cart, wishlist, removeFromCart, removeFromWishlist, clearCart}}></Outlet>

<Footer></Footer>

</div>
);
};

export default Root;