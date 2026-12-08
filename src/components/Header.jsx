import React from 'react';
import { User2Icon } from 'lucide-react';
const Header = () => {
  return (
    <div className="bg-black text-white rounded p-6 ">
      <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <User2Icon />
        <div className="flex flex-col">
        <h1 className="font-bold">USER HUB</h1>
        <h2 className="text-sm text-gray-400">Management Hub</h2>
        </div>
      </div>
      <button className="bg-white text-black px-5 py-2 rounded-lg hover:bg-gray-300">
        Login
      </button>
      </div>
    </div>
  )
}

export default Header
