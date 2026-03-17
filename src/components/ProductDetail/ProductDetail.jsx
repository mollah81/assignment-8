import React from 'react';
import { useLoaderData, useParams, useOutletContext } from 'react-router-dom';
import { FaShoppingCart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";

const ProductDetail = () => {

const { addToCart, addToWishlist } = useOutletContext();

const { product_id } = useParams();

const data = useLoaderData();

const product = data.find(product => product.product_id === product_id);

const { product_image, product_title, description, specification, rating,  price} = product;

return (
<div>
    {/* Header section */}
    <div className='bg-purple-600 text-white py-16 text-center'>
       <h2 className="text-3xl fond-bold">Product Details </h2>
      <p className="text-sm mt-2">Explore the latest gadgets that will take your experience to the next level.</p>
         </div>

{/* product card */}
<div className='bg-gray-100 py-12'>
<div className='max-w-4xl mx-auto bg-white p-8 rounded-2xl flex gap-8 shadow'>
{/* image */}
<div className='w-1/3 mt-14'>
<img src={product_image}  alt={product_title} className='rounded-lg' />

</div>
{/* product info */}
<div className='flex-1'>
    <h2 className="text-2xl fond-bold">{product_title}</h2>
  <p className="mt-2 font-semibold"> price:${price}</p>
  <span className="badge badge-success mt-2">In Stock</span>
  <p className="mt-4 text-gray-600">{description}</p>
 <h3 className="mt-3 font-bold">specification</h3>
 <ul className="list-decimal ml-6 text-gray-600">
    {
        specification.map((spec, index)=>(
            <li key={index}>{spec}</li>

        ))
    }
 </ul>
 <h3 className="font-bold mt-4">Rating</h3>
 {/* <div className="flex items-center gap-2 mt-2">
    <FaStar className="text-yellow-400"/>
    <FaStar className="text-yellow-400"/>
    <FaStar className="text-yellow-400"/>
    <FaStar className="text-yellow-400"/>
    <FaStar className="text-yellow-300"/>
    <span className="ml-2 text-sm bg-gray-200 px-2 py-1 rounded">
{rating}
</span>
    
 </div>  */}

<div className="rating">
  <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500" />
  <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500" />
  <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500" />
  <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-500" />
  <input type="radio" name="rating-4" className="mask mask-star-2 bg-green-200"  />
  <span className="ml-2 text-sm bg-gray-200 px-2 py-1 rounded">
{rating}
</span>
</div>

{/* Button */}
<div className="flex gap-4 mt-6">
<button
onClick={() => addToCart(product)}
className="btn bg-orange-500 text-white"
>
Add To Cart <FaShoppingCart />
</button>

<button
onClick={() => addToWishlist(product)}
className="btn btn-circle btn-outline"
>
<FaHeart />
</button>
</div>
</div>
</div>
</div>
</div>

);
};

export default ProductDetail;