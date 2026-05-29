import { useState } from "react";

export default function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e:any) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      alert("Please enter both username and password");
      return;
    }
    try {
      const response = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username.trim(),
          password: password.trim(),
        }),
      });
      console.log("Raw Response:", response);
      const data = await response.json();

      console.log("Response:", data);

    if (response.ok && data.status === "success") {
      alert("Login Successful");

      localStorage.setItem("user", JSON.stringify(data.user));

      window.location.href = "/dashboard";
    } else {
      alert("Login Failed");
    }

  } catch (error) {
    console.log("Server Error:", error);
    alert("Server Error");
  }
};

  return (
    <section className="w-screen h-screen bg-linear-to-br from-black via-gray-900 to-black flex items-center justify-center">

      <section className="w-[90%] h-[80%] rounded-lg grid grid-cols-2 overflow-hidden shadow-2xl">

        {/* LEFT SIDE */}
        <div className="flex flex-col items-center justify-center text-white gap-6 p-10">

          <img src="/logo.png" className="w-28 h-28" />

          <h1 className="text-4xl font-bold">Salon Management</h1>

          <p className="text-gray-400 text-center max-w-xs">
            Manage your salon appointments, staff, and customers with ease.
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center bg-white">

          <form
            onSubmit={handleLogin}
            className="w-[80%] flex flex-col items-center justify-center gap-5"
          >

            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Login
            </h1>

            <input
              type="text"
              placeholder="Username"
              className="w-full p-3 border border-gray-300 rounded-md"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 border border-gray-300 rounded-md"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="submit"
              className="w-full p-3 bg-blue-300 font-bold rounded-md hover:bg-blue-400 cursor-pointer transition duration-200"
            >
              Login
            </button>

            <p className="text-sm text-gray-400">
              © 2026 Salon System
            </p>

          </form>

        </div>

      </section>
    </section>
  );
}