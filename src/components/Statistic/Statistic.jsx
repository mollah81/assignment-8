import React from 'react';
import { useLoaderData } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

const Statistic = () => {

const products = useLoaderData();

// 🔥 clean + limit data
const chartData = products.slice(0, 8).map(product => ({
  name: product.product_title.slice(0, 6),
  price: Number(product.price)
}));

return (

<div>

{/* 🔷 HEADER */}

<div className="bg-gradient-to-r from-purple-600 to-purple-500 text-white py-16 text-center">

<h2 className="text-3xl font-bold">
Statistics
</h2>

<p className="mt-2">
Explore the latest gadgets that will take your experience to the next level.
</p>

</div>

{/* 🔷 CHART CARD */}

<div className="max-w-5xl mx-auto mt-10 bg-white p-6 rounded-xl shadow">

<h2 className="text-2xl font-bold mb-6">
Statistics
</h2>

<ResponsiveContainer width="100%" height={350}>

<BarChart data={chartData}>

<XAxis dataKey="name" />
<YAxis />
<Tooltip />
<Legend />

<Bar
  dataKey="price"
  fill="#7c3aed"
  radius={[10, 10, 0, 0]}
/>

</BarChart>

</ResponsiveContainer>

</div>

</div>

);

};

export default Statistic;