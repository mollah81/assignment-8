import React, { useEffect, useState } from 'react';
import Product from '../Product/Product';
import Sidebar from '../Sidebar/Sidebar';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState("All");
    useEffect(()=>{
        fetch('./ProductsData.json')
        .then(res=>res.json())
        .then(data=>setProducts(data))
    },[])
const filteredProducts =
category === "All"
? products: products.filter(product => product.category === category);

    return (
        <div className="flex max-w-5xl gap-8 mt-72">
   {/* Sidebar */}
<Sidebar
setCategory={setCategory}
activeCategory={category}
/>
{/* Product section */}
        <div className='flex-1'>
            <h2 className="text-3xl font-bold text-center text-black">Explore cutting edge gadget</h2>
           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12'>
            {
            filteredProducts.map(product => <Product product={product} key={product.product_id}></Product>)
           }
           </div>
           </div>
        </div>
    );
};

export default Products;