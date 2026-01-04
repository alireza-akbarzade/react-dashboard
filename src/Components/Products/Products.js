import React from 'react'
import Errorbox from '../Errorbox/Errorbox'
import AddNewProduct from '../AddNewProduct/AddNewProduct'

export default function Products() {
  return (
    <div>
      <AddNewProduct/>
     <Errorbox msg='هیچ محصولی یافت نشد'/>
    </div>
  )
}
