import React, { useState } from "react";
import {createBrowserRouter, Outlet, RouterProvider} from "react-router-dom"
import GradientImage from "./Gradient"
import DropdownFilter from "./Filter"
import Debounce from "./Debounce";
import Header from "./Header";

const Layout = () => {
  return (
    <>
      <Header/>
      <Outlet />
    </>
  )
}

const router = createBrowserRouter([
  {
    element: <Layout />, children:[
      { path: "/", element: <GradientImage /> },
      { path: "/filter", element: <DropdownFilter /> },
      { path: "/debounce", element: <Debounce /> }
    ]
  }
])

export default function App() {

  return (
    <div>
      <RouterProvider router={router} /> 
    </div>
  );
}