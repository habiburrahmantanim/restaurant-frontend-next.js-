import React from 'react'

const OrdersPage = () => {
  return (
    <div className="p-4 lg:px-20 xl:px-40">
      <table className="w-full border-separate border-spacing-3">
        <thead className="">
          <tr className="text-left">
            <th className="hidden md:block">Order ID</th>
            <th>Date</th>
            <th>Price</th>
            <th className="hidden md:block">Products</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className="text-left text-sm md:text-base odd:bg-gray-100">
            <td className="hidden md:block py-6 px-1">1</td>
            <td className="py-6 px-1">2022-01-01</td>
            <td className="py-6 px-1">$10.99</td>
            <td className="hidden md:block py-6 px-1">2 x Pizza, 1 x Salad</td>
            <td className="py-6 px-1">Delivered</td>
          </tr>

          <tr className="text-left text-sm md:text-base odd:bg-gray-100">
            <td className="hidden md:block py-6 px-1">2</td>
            <td className="py-6 px-1">2022-01-01</td>
            <td className="py-6 px-1">$10.99</td>
            <td className="hidden md:block py-6 px-1">2 x Pizza, 1 x Salad</td>
            <td className="py-6 px-1">Delivered</td>
          </tr>
          <tr className="text-left text-sm md:text-base odd:bg-gray-100">
            <td className="hidden md:block py-6 px-1">3</td>
            <td className="py-6 px-1">2022-01-01</td>
            <td className="py-6 px-1">$10.99</td>
            <td className="hidden md:block py-6 px-1">2 x Pizza, 1 x Salad</td>
            <td className="py-6 px-1">Delivered</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default OrdersPage
