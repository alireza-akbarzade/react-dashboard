import React from "react";
import { useRoutes } from "react-router-dom";

import Sidebar from "./Components/Sidebar/Sidebar";

import routes from "./routes";


import './App.css'

export default function App() {

  const router = useRoutes(routes)

  return (
    <>
      <Sidebar />


        {router}
     
    </>
  );
}
