import React from 'react';

const categories = [
"All",
"Laptops",
"Phones",
"Accessories",
"Smart Watches",
"MacBook",
"Iphone"
];

const Sidebar = ({setCategory, activeCategory}) => {
    return (
<div className="w-60 bg-base-200 p-4 rounded-xl">

{categories.map((cat) => (

<button
key={cat}
onClick={() => setCategory(cat)}
className={`btn btn-block mb-3 
${activeCategory === cat ? "btn-primary" : "btn-outline"}`}
>

{cat}

</button>

))}

</div>
    );
};

export default Sidebar;