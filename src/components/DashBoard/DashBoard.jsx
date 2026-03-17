import { useState } from "react";
import { useOutletContext } from "react-router-dom";

const DashBoard = () => {

const {
cart, wishlist, removeFromCart, removeFromWishlist, clearCart} = useOutletContext();

const [activeTab, setActiveTab] = useState("cart")
const [sorted, setSorted] = useState(false)

const items = activeTab === "cart" ? cart : wishlist

const sortedItems = sorted
? [...items].sort((a,b)=>b.price-a.price)
: items

const totalCost = cart.reduce((sum,item)=> sum + item.price ,0)

return (

<div>

{/* Header */}

<div className="bg-gradient-to-r from-purple-600 to-purple-500 text-white py-16 text-center">

<h2 className="text-3xl font-bold">Dashboard</h2>

<p className="mt-2">
Explore the latest gadgets that will take your experience to the next level.
</p>

<div className="flex justify-center gap-4 mt-6">

<button
onClick={()=>setActiveTab("cart")}
className={`btn ${activeTab==="cart" ? "bg-white text-purple-600":"btn-outline text-white"}`}
>
Cart
</button>

<button
onClick={()=>setActiveTab("wishlist")}
className={`btn ${activeTab==="wishlist" ? "bg-white text-purple-600":"btn-outline text-white"}`}
>
Wishlist
</button>

</div>

</div>

{/* Content */}

<div className="max-w-5xl mx-auto mt-10">

{/* Header Row */}

{activeTab==="cart" &&(

<div className="flex justify-between items-center mb-6">

<h2 className="text-2xl font-bold">Cart</h2>

<div className="flex gap-4 items-center">

<h3>Total Cost: ${totalCost}</h3>

<button
onClick={()=>setSorted(!sorted)}
className="btn btn-outline text-purple-600"
>
Sort by Price
</button>

<button
onClick={()=>document.getElementById("purchase_modal").showModal()}
className="btn bg-purple-600 text-white"
>
Purchase
</button>

</div>

</div>

)}

{/* Items */}

{
sortedItems.map(product =>(

<div
key={product.product_id}
className="card bg-base-100 shadow mb-4"
>

<div className="card-body flex flex-row justify-between items-center">

<div className="flex gap-4">

<img
src={product.product_image}
className="w-24 h-20 rounded object-cover"
/>

<div>

<h3 className="font-bold">
{product.product_title}
</h3>

<p className="text-sm text-gray-500">
{product.description}
</p>

<p className="font-semibold">
Price: ${product.price}
</p>

</div>

</div>

<button
onClick={() =>
activeTab==="cart"
? removeFromCart(product.product_id)
: removeFromWishlist(product.product_id)
}
className="btn btn-circle btn-outline text-red-500"
>
✖
</button>

</div>

</div>

))
}

</div>

{/* DaisyUI Modal */}

<dialog id="purchase_modal" className="modal">

<div className="modal-box text-center">

<h3 className="font-bold text-2xl text-green-500">
🎉 Congratulations!
</h3>

<p className="py-2">
Your purchase was successful
</p>

<p>Total: ${totalCost}</p>

<div className="modal-action justify-center">

<form method="dialog">

<button
onClick={clearCart}
className="btn bg-purple-600 text-white"
>
Close
</button>

</form>

</div>

</div>

</dialog>

</div>

)

}

export default DashBoard