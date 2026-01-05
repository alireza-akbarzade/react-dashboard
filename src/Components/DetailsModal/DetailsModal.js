import React from 'react'
import "./DetailsModal.css"

export default function DetailsModal() {
  return (
 
      <div className="details-modal modal-parent active">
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
