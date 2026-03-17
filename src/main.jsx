import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Root from './components/Root/Root';
import ErrorPage from './components/ErrorPage/ErrorPage';
import Home from './components/Home/Home';
import DashBoard from './components/DashBoard/DashBoard';
import Product from './components/Product/Product';
import ProductDetail from './components/ProductDetail/ProductDetail';
import Statistic from './components/Statistic/Statistic';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
      {
        path:'/',
        element:<Home></Home>
      },
      {
       path:'products/:product_id',
       element:<ProductDetail></ProductDetail>,
       loader:()=>fetch('/ProductsData.json')
      },

      {
      path:'/statistic',
      element:<Statistic></Statistic>,
      loader:()=>fetch('/ProductsData.json')
    
      },
      
      {
        path:'dashboard',
        element:<DashBoard></DashBoard>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
