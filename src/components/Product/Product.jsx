import React from 'react';
import { Link } from 'react-router-dom';

const Product = ({product}) => {
    const { product_id, product_image, product_title, category, price} =product;
    return (
      <Link to={`/products/${product_id}`}>
      <div className="card bg-base-100 w-96 shadow-sm p-6">
  <figure className='bg-red-200 py-8 rounded-xl'>
    <img
      src={product_image}
      className='w-full h-48 object-cover rounded'
      alt="" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{product_title}</h2>
    <p>price:{price}</p>
    <div className="card-actions justify-left">
      <button className="btn rounded-full border-red-500 text-violet-600">View details</button>
    </div>
  </div>
</div>
      </Link>
    );
};

export default Product;