import React, { useEffect } from 'react'
import "./DetailsModal.css"

export default function DetailsModal({ onHide }) {

  useEffect(() => {
    const chekkey = (event) => {
      console.log(event);

      if (event.keyCode == 27) { onHide() }
    }
    window.addEventListener('keydown', chekkey)

    return () => window.removeEventListener('keydown', chekkey)
  })
  return (
    

      <div className="details-modal modal-parent active">
        
          <p  >❌press esc to exit❌</p>
        
        <table className="cms-table">
          <thead>
            <tr>
              <th>اسم</th>
              <th>قیمت</th>
              <th>محبوبیت</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>لپتاپ</td>
              <td>۱۲،۰۰۰،۰۰۰</td>
              <td>91</td>
            </tr>
          </tbody>
        </table>

      </div>

  
  )
}
