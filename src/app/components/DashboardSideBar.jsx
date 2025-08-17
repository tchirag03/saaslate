import React from 'react'
import { useState } from 'react'

function DashboardSideBar() {

    const [selectedPage, setSelectedPage] = useState("orders");
  return (
    
      <div className="w-64 bg-white shadow-lg">
        <div className="p-4 font-semibold text-blue-600 border-b">ACCOUNT MAIN</div>
        <ul className="py-4">
          <li className={`px-4 py-2 cursor-pointer hover:bg-blue-50 ${selectedPage === "orders" ? "bg-blue-100 text-blue-600" : ""}`}>NEW ORDERS</li>
          <li className="px-4 py-2 cursor-pointer hover:bg-blue-50">ORDERS HISTORY</li>
          <li className="px-4 py-2 cursor-pointer hover:bg-blue-50">MY WISHLIST</li>
          <li className="px-4 py-2 cursor-pointer hover:bg-blue-50">TRANSACTIONS</li>
          <li className="px-4 py-2 cursor-pointer hover:bg-blue-50">PROFILE SETTING</li>
          <li className="px-4 py-2 cursor-pointer hover:bg-blue-50 text-red-500">LOG OUT</li>
        </ul>
      </div>
    
  )
}

export default DashboardSideBar
