import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export const initialUsers = [
    {
        id: 1,
        first_name: 'John',
        last_name: 'Doe',
        email: 'john.doe@example.com',
        phone: 1234567890,
        role: "Manager"
    },
    {
        id: 2,
        first_name: 'Jane',
        last_name: 'Doe',
        email: 'jane.doe@example.com',
        phone: 1234567890,
        role: "User"
    },
    {
        id: 3,
        first_name: 'Jim',
        last_name: 'Beam',
        email: 'jim.beam@example.com',
        phone: 1234567890,
        role: "Admin"
    }
]

const Home = () => {
    const [users, setUsers] = useState(initialUsers);

    const deleteUser = (id) => {
        setUsers((prevUsers) =>
            prevUsers.filter((user) => user.id !== id)
        );
    };

    const editUser = (id) => {
        navigate(`/createUser?id=${id}`)
    }

    const navigate = useNavigate();
    return (
        <div className='bg-blue-100 h-screen w-screen flex items-start justify-center'>
            <div className='w-full m-5'>
                <button className='bg-blue-500 p-2 rounded-[10px] cursor-pointer m-2 hover:bg-blue-600' onClick={() => { navigate("/createuser") }}>Create User</button>
                <table className='w-full'>
                    <thead className='bg-blue-200'>
                        <tr >
                            <th className='p-2 text-left'>First Name</th>
                            <th className='p-2 text-left'>Last Name</th>
                            <th className='p-2 text-left'>Email</th>
                            <th className='p-2 text-left'>Action</th>
                            <th className='p-2 text-left'>Phone</th>

                        </tr>
                    </thead>
                    <tbody className='flex-1 justify-center items-center'>
                        {users?.length > 0 ? users.map((user) => (
                            <tr key={user.id}>
                                <td className='p-2 text-left'>{user.first_name}({user.role})</td>
                                <td className='p-2 text-left'>{user.last_name}</td>
                                <td className='p-2 text-left'>{user.email}</td>
                                <td className='p-2 text-left'>{user.phone}</td>

                                <td className='p-2 text-left flex justify-left gap-2'>
                                    <button className='bg-green-500 text-white px-4 py-2 rounded-md cursor-pointer hover:bg-green-600' onClick={() => editUser(user.id)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-edit-2"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" /><path d="m15 5 5 5" /><path d="m4.5 13.5 3 3" /></svg>
                                    </button>
                                    <button className='bg-red-500 text-white px-4 py-2 rounded-md cursor-pointer hover:bg-red-600' onClick={() => deleteUser(user.id)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-2"><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M10 11v6" /><path d="M14 11v6" /></svg>
                                    </button>
                                </td>
                            </tr>
                        )) : <div className='text-black flex text-center justify-center'>Users not Found!</div>}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Home;