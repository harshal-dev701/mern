import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { initialUsers } from "./home";

const CreateUser = () => {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams();
    const id = searchParams.get("id");
    console.log("id", id, searchParams)

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    role: "",
  });

  useEffect(() => {
    if (id) {
      const editedUser = initialUsers.find(
        (item) => item.id === Number(id)
      );
  
      if (editedUser) {
        setFormData({
          first_name: editedUser.first_name,
          last_name: editedUser.last_name,
          email: editedUser.email,
          phone: editedUser.phone,
          role: editedUser.role || "",
        });
      }
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    if (id) {
      // Update existing user
      const index = initialUsers.findIndex(
        (item) => item.id === Number(id)
      );
  
      if (index !== -1) {
        initialUsers[index] = {
          ...initialUsers[index],
          ...formData,
        };
      }
  
    } else {
      // Create new user
      initialUsers.push({
        id: initialUsers.length
          ? initialUsers[initialUsers.length - 1].id + 1
          : 1,
        ...formData,
      });
      }
  
    navigate("/");
  };
  const handleReset = () => {
    setFormData({
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      role: "",
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-8">
      <div className="w-full max-w-3xl rounded-xl bg-white shadow-lg border border-gray-200">
        {/* Header */}
        <div className="border-b px-8 py-6">
          <h1 className="flex gap-2 text-3xl font-bold text-gray-800">
          <div className="cursor-pointer" onClick={() => navigate("/")}>{"<"}</div>
           {id ? "Edit" : "Create"} User
          </h1>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* First Name */}
            <div>
              <label className="block mb-2 font-medium">
                First Name
              </label>

              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                placeholder="John"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block mb-2 font-medium">
                Last Name
              </label>

              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                placeholder="Doe"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 font-medium">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@gmail.com"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block mb-2 font-medium">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="9876543210"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            {/* Role */}
            <div className="md:col-span-2">
              <label className="block mb-2 font-medium">
                Role
              </label>

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              >
                <option value="">Select Role</option>
                <option value="Admin">Admin</option>
                <option value="Manager">Manager</option>
                <option value="User">User</option>
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex justify-end gap-4">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-gray-300 px-6 py-3 font-medium hover:bg-gray-100"
            >
              Reset
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white hover:bg-blue-700 transition"
            >
              {id ? "Edit" : "Create"} User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateUser;