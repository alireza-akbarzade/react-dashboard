import React from 'react'
import Errorbox from '../Errorbox/Errorbox'
import AddNewProduct from '../AddNewProduct/AddNewProduct'
import ProductsTable from '../ProductsTable/ProductsTable'

export default function Products() {
  return (
    <div>
      <AddNewProduct/>
     <Errorbox msg='هیچ محصولی یافت نشد'/>
     <ProductsTable/>

    </div>
  )
}
