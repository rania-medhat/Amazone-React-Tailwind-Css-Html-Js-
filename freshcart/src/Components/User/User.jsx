// import React, { useState } from 'react';
// import { useQuery } from '@tanstack/react-query';

// // Function to fetch data from backend
// export default function User() {
// const fetchUsers = async ({ queryKey }) => {
//   const [_key, { name, role, page, pageSize }] = queryKey;
//   const response = await fetch("http://localhost:7056/api/User?page=${page}&pageSize=${pageSize}&name=${name || ''}&role=${role || ''}");
//   if (!response.ok) {
//     throw new Error('Error fetching users');
//   }
//   return response.json();
// };

// const UserList = () => {
//   const [nameFilter, setNameFilter] = useState('');
//   const [roleFilter, setRoleFilter] = useState('');
//   const [page, setPage] = useState(1);
//   const pageSize = 10;

//   const { data, isLoading, isError, error } = useQuery(
//     ['users', { name: nameFilter, role: roleFilter, page, pageSize }],
//     fetchUsers,
//     {
//       keepPreviousData: true,
//       staleTime: 5000, // Cache the data for 5 seconds before refetching
//     }
//   );

//   if (isLoading) return <div className="text-center">Loading...</div>;
//   if (isError) return <div className="text-center text-red-500">{error.message}</div>;

//   return (
//     <div className="min-h-screen bg-[#f0f4ff] p-8 font-sans">
//       <h1 className="text-3xl font-bold text-center mb-6 text-[#1d1d1d]">
//         👤 User Management
//       </h1>

//       {/* Filter Inputs */}
//       <div className="flex gap-4 mb-6 justify-center">
//         <input
//           type="text"
//           placeholder="Search by name..."
//           className="px-4 py-2 border border-gray-300 rounded-lg shadow-sm"
//           value={nameFilter}
//           onChange={(e) => setNameFilter(e.target.value)}
//         />
//         <input
//           type="text"
//           placeholder="Filter by role..."
//           className="px-4 py-2 border border-gray-300 rounded-lg shadow-sm"
//           value={roleFilter}
//           onChange={(e) => setRoleFilter(e.target.value)}
//         />
//       </div>

//       {/* User Table */}
//       <div className="bg-white rounded-xl shadow-lg overflow-hidden mx-auto w-full max-w-5xl">
//         <table className="min-w-full text-sm text-left">
//           <thead className="bg-[#3366ff] text-white">
//             <tr>
//               <th className="px-6 py-3">#</th>
//               <th className="px-6 py-3">Full Name</th>
//               <th className="px-6 py-3">Email</th>
//               <th className="px-6 py-3">Role</th>
//             </tr>
//           </thead>
//           <tbody>
//             {data?.length > 0 ? (
//               data.map((user, i) => (
//                 <tr key={user.id} className="border-t hover:bg-gray-50">
//                   <td className="px-6 py-4">{(page - 1) * pageSize + i + 1}</td>
//                   <td className="px-6 py-4">{user.fullName}</td>
//                   <td className="px-6 py-4">{user.email}</td>
//                   <td className="px-6 py-4">{user.role}</td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td className="px-6 py-4 text-center" colSpan={4}>
//                   No users found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex justify-center mt-6 gap-4">
//         <button
//           className="bg-[#3366ff] text-white px-4 py-2 rounded-lg disabled:opacity-50"
//           onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
//           disabled={page === 1}
//         >
//           Previous
//         </button>
//         <button
//           className="bg-[#3366ff] text-white px-4 py-2 rounded-lg"
//           onClick={() => setPage((prev) => prev + 1)}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };
// };
// export default User;
// src/components/User/User.jsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const fetchUsers = async () => {
  const res = await axios.get('http://localhost:7056/api/User');
  return res.data;
};

function User() {
  const { data, isLoading, isError, error } = useQuery(['users'], fetchUsers);

  if (isLoading) return <div className="text-center text-blue-600 mt-10">جاري تحميل المستخدمين...</div>;
  if (isError) return <div className="text-center text-red-500 mt-10">حصل خطأ: {error.message}</div>;

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-blue-100 to-blue-50">
      <h1 className="text-3xl font-bold text-center text-blue-900 mb-8">قائمة المستخدمين</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map(user => (
          <div key={user.id} className="bg-white border border-blue-200 rounded-lg shadow-lg p-4 hover:shadow-xl transition">
            <h2 className="text-xl font-bold text-blue-800">{user.fullName}</h2>
            <p className="text-gray-700 mt-1">{user.email}</p>
            <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full shadow-sm">
              {user.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default User;