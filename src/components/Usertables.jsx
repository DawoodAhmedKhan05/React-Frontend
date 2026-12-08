import React from 'react'
import users from '../data/user.js'

const Usertables = () => {
  return (
    <div className="w-full min-h-screen p-6">

      <table className="w-full border-collapse border border-black">

        <thead>
          <tr className="bg-gray-200">
            <th className="border p-4">ID</th>
            <th className="border p-4">NAME</th>
            <th className="border p-4">EMAIL</th>
            <th className="border p-4">GENDER</th>
            <th className="border p-4">STATUS</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td className="border p-4">{u.id}</td>
              <td className="border p-4">{u.name}</td>
              <td className="border p-4">{u.email}</td>
              <td className="border p-4">{u.gender}</td>
              <td className="border p-4">{u.status}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  )
}

export default Usertables