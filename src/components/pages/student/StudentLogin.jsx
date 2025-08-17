import React, {    useState } from "react";
import { useNavigate } from "react-router-dom";
function StudentLogin() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      formData.email === "test@example.com" &&
      formData.password === "12345"
    ) {
     navigate('/student/dashboard')
    } else {
      alert("Invalid email or password");
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    console.log("Signup data:", formData);
   
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white rounded shadow-md p-6">
        <div className="flex justify-between mb-4">
          <button
            className={`w-1/2 py-2 ${
              isLogin ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={`w-1/2 py-2 ${
              !isLogin ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setIsLogin(false)}
          >
            Signup
          </button>
        </div>

        {isLogin ? (
          <form onSubmit={handleLogin}>
            <label className="block mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border px-3 py-2 mb-4"
            />

            <label className="block mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border px-3 py-2 mb-4"
            />

            <button className="w-full bg-blue-600 text-white py-2 rounded">
              Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignup}>
            <label className="block mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border px-3 py-2 mb-4"
            />

            <label className="block mb-2">Mobile</label>
            <input
              type="text"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              className="w-full border px-3 py-2 mb-4"
            />

            <label className="block mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border px-3 py-2 mb-4"
            />

            <label className="block mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border px-3 py-2 mb-4"
            />

            <button className="w-full bg-blue-600 text-white py-2 rounded">
              Signup
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default StudentLogin;
