// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useStore } from "../store/useStore";

// const Register = () => {
//   const setUser = useStore((state) => state.setUser);
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     username: "",
//     email: "",
//     mobile: "",
//   });

//   const [errors, setErrors] = useState({});

//   const validateForm = () => {
//     const tempErrors = {};
//     const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const phonePattern = /^\d{10}$/;

//     if (!formData.name.trim()) {
//       tempErrors.name = "Name is required";
//     }
//     if (!formData.username.trim()) {
//       tempErrors.username = "Username is required";
//     }
//     if (!emailPattern.test(formData.email)) {
//       tempErrors.email = "Invalid email format";
//     }
//     if (!phonePattern.test(formData.mobile)) {
//       tempErrors.mobile = "Mobile must be 10 digits";
//     }

//     setErrors(tempErrors);
//     return Object.keys(tempErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (validateForm()) {
//       setUser(formData);
//       navigate("/categories");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
//       <form onSubmit={handleSubmit} className="w-full max-w-md bg-gray-900 p-8 rounded-lg">
//         <h1 className="text-3xl font-bold mb-6">Super app</h1>
//         <p className="text-gray-400 mb-6">Create your new account</p>

//         <div className="mb-4">
//           <label className="block text-sm mb-2">Name</label>
//           <input
//             type="text"
//             value={formData.name}
//             onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//             className="w-full bg-gray-800 border border-gray-700 p-2 rounded text-white"
//           />
//           {errors.name && <span className="text-red-500 text-sm">{errors.name}</span>}
//         </div>

//         <div className="mb-4">
//           <label className="block text-sm mb-2">Username</label>
//           <input
//             type="text"
//             value={formData.username}
//             onChange={(e) => setFormData({ ...formData, username: e.target.value })}
//             className="w-full bg-gray-800 border border-gray-700 p-2 rounded text-white"
//           />
//           {errors.username && <span className="text-red-500 text-sm">{errors.username}</span>}
//         </div>

//         <div className="mb-4">
//           <label className="block text-sm mb-2">Email</label>
//           <input
//             type="email"
//             value={formData.email}
//             onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//             className="w-full bg-gray-800 border border-gray-700 p-2 rounded text-white"
//           />
//           {errors.email && <span className="text-red-500 text-sm">{errors.email}</span>}
//         </div>

//         <div className="mb-6">
//           <label className="block text-sm mb-2">Mobile Number</label>
//           <input
//             type="text"
//             value={formData.mobile}
//             onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
//             className="w-full bg-gray-800 border border-gray-700 p-2 rounded text-white"
//           />
//           {errors.mobile && <span className="text-red-500 text-sm">{errors.mobile}</span>}
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-2 rounded"
//         >
//           Continue
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Register;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const Register = () => {
  const setUser = useStore((state) => state.setUser);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const tempErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\d{10}$/;

    if (!formData.name.trim()) {
      tempErrors.name = "Name is required";
    }
    if (!formData.username.trim()) {
      tempErrors.username = "Username is required";
    }
    if (!emailPattern.test(formData.email)) {
      tempErrors.email = "Invalid email format";
    }
    if (!phonePattern.test(formData.mobile)) {
      tempErrors.mobile = "Mobile must be 10 digits";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setUser(formData);
      navigate("/categories");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Left Side - Background Image */}
      <div
        className="hidden lg:flex lg:w-1/2 bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=1200&fit=crop')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center items-start p-12 w-full">
          <div className="max-w-md">
            <h2 className="text-5xl font-bold mb-6 text-white">Super app</h2>
            <p className="text-xl text-green-400 font-semibold mb-4">
              Discover new things on Superapp
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Create your account and explore a world of entertainment, weather updates, 
              news, productivity tools, and movie recommendations all in one place.
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Registration Form */}
      <div className="w-full lg:w-1/2 bg-gray-900 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-white mb-2">Super app</h1>
            <p className="text-gray-400">Create your new account</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-2">{errors.name}</p>
              )}
            </div>

            {/* Username Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Choose a username"
                className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition"
              />
              {errors.username && (
                <p className="text-red-500 text-sm mt-2">{errors.username}</p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-2">{errors.email}</p>
              )}
            </div>

            {/* Mobile Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Mobile Number
              </label>
              <input
                type="text"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Enter 10-digit mobile number"
                maxLength="10"
                className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition"
              />
              {errors.mobile && (
                <p className="text-red-500 text-sm mt-2">{errors.mobile}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-3 rounded-lg transition-colors duration-200 mt-8"
            >
              Continue
            </button>
          </form>

          {/* Footer Text */}
          <p className="text-center text-gray-500 text-sm mt-8">
            By creating an account, you agree to our Terms of Service
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;