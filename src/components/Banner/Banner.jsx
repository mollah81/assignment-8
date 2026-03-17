import React from 'react';
import bannerImg from '../../assets/banner.jpg'
const Banner = () => {
    return (
   <div className="bg-gradient-to-r from-purple-600 to-purple-500 rounded-b-[40px] rounded-3xl pt-16 pb-52 text-white relative ">
  <div className="max-w-5xl mx-auto text-center px-6">
  
      <h1 className="text-4xl md:text-5xl font-bold leading-tight">Upgrade your restaurent menu with gadget heaven accessories </h1>
      <p className="py-6 text-sm md:text-base max-w-2xl mx-auto opacity-90">
        explore the latest gadget that will take your experience to the next lavel.From the smart phone device to the coolest all accessories , we have all
      </p>
      <button className="btn  bg-amber-50">Shop Now</button>
    
    
  </div>
  <div className="max-w-4xl mx-auto px-6 absolute left-1/2 transform -translate-x-1/2 top-[75%]">
    <div className="bg-white/20 backdrop-blur-md p-6 rounded-3xl border border-white/40 shadow-lg">
      <img
        src={bannerImg}
        alt=""
        className="rounded-2xl w-full"
      />
    </div>
  </div>
</div>
    );
};

export default Banner;