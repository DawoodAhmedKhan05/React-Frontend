import React from 'react'

const Cards = () => {
  return (
      <div className="grid grid-cols-2 gap-4">
      <div className="flex justify-between rounded-2xl bg-blue-500 p-4 pb-20 m-1">
    <div>
      <h1>Card 1</h1>
      <h2>This is card number 1.</h2>
    </div>
    <button className="border-2 px-4 mx-4 rounded-2xl hover:bg-gray-50">
    login
    </button>
    </div>

     <div className="flex justify-between rounded-2xl bg-black text-white p-4 pb-20 m-1">
      <div className="">
      <h1>Card 2</h1>
      <h2>This is card number 2.</h2>
      </div>
      <button className="border-2 px-4 mx-4 rounded-2xl hover:bg-gray-100">login</button>
    </div>

    <div className="rounded-2xl flex justify-between bg-pink-300 p-4 pb-20 m-1">
    <div>
      <h1>Card 3</h1>
      <h2>This is card number 3.</h2>
    </div>
    <button className="border-2 rounded-2xl px-4 mx-4 hover:bg-gray-50">
    Login
    </button>
    </div>

    <div className="flex justify-between rounded-2xl bg-lime-300  p-4 pb-20 m-1">
    <div>
      <h1>Card 4</h1>
      <h2>This is card number 4.</h2>
    </div>
    <button className="border-2 rounded-2xl px-4 mx-4 hover:bg-gray-50"> Login</button>
    </div>

    </div>
  )
}

export default Cards
