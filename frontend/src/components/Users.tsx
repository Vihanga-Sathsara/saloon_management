import { useEffect, useState } from "react";
import {
  UsersIcon,
  UserPlus,
  Search,
  ShieldCheck,
} from "lucide-react";

const Users = () => {

    const [activeTab, setActiveTab] = useState("all");
    const [userList, setUserList] = useState<any[]>([]);
    const [selectedUser, setSelectedUser] = useState<any>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [permissions, setPermissions] = useState<string[]>([]);
    const [role, setRole] = useState("");
    const [notFIll,setNotFill] = useState(false);
    const [, setManualEdit] = useState(false);

    // =========================
    // ROLE CHANGE
    // =========================
    const handleRoleChange = (value: string) => {
        setRole(value);

        let defaultPermissions: string[] = [];

        if (value === "admin") {
            defaultPermissions = [
                "users",
                "staffs",
                "customers",
                "appointments",
                "services",
                "products",
                "reports"
            ];
        }

        if (value === "employee") {
            defaultPermissions = [
                "customers",
                "appointments",
                "products"
            ];
        }

        // reset only (no override bug)
        setPermissions(defaultPermissions);
        setManualEdit(false);
    };

    const togglePermission = (perm: string) => {
        setManualEdit(true);

        setPermissions(prev =>
            prev.includes(perm)
                ? prev.filter(p => p !== perm)
                : [...prev, perm]
        );
    };

    const handleEdit = (user: any) => {
        setSelectedUser(user);
        setIsModalOpen(true);
    };

    const toggleStatus = async (id: number) => {
    try {

        const response = await fetch(
            "http://localhost:3308/toggle-status",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id }),
            }
        );

        const data = await response.json();

        if (data.status === "success") {
            getUsers();
            alert("User status updated successfully!");
        }

    } catch (error) {
        console.log(error);
    }
};

    const createUser = async () => {
    try {
        const permissionObject = {
            users: permissions.includes("users"),
            staffs: permissions.includes("staffs"),
            customers: permissions.includes("customers"),
            appointments: permissions.includes("appointments"),
            services: permissions.includes("services"),
            products: permissions.includes("products"),
            reports: permissions.includes("reports"),
        };

        if (!username || !password || !role) {
            alert("Please fill in all fields");
            setNotFill(true)
            return;
        }

        const response = await fetch("http://localhost:3308/add-user", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password,
                role,
                permissions: permissionObject
            })
        });

        const data = await response.json();

        if (data.status === "success") {
            alert("User created successfully!");
            setUsername("");
            setPassword("");
            setRole("");
            setPermissions([]);
            getUsers(); 
        } else {
            alert("Failed: " + data.message);
        }

    } catch (err) {
        console.log(err);
    }
};

    // =========================
    // GET USERS
    // =========================
    useEffect(() => {
        getUsers();
    }, []);

    const getUsers = async () => {
        try {
            const response = await fetch("http://localhost:3308/users");
            const data = await response.json();

            if (data.status === "success") {
                setUserList(data.users);
            }
        } catch (error) {
            console.log("Error fetching users:", error);
        }
    };

    

    // =========================
    // UI
    // =========================
    return (
        <section className="w-full h-full flex flex-col items-start justify-start gap-5 p-5">

            <p className="text-3xl text-blue-700 font-bold">
                Users Management
            </p>

            {/* TABS */}
            <div className="w-[90%] h-[10%] flex items-center justify-start">
                <ul className="flex items-center justify-center gap-5">

                    <li
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition ${
                            activeTab === "all"
                                ? "bg-blue-500 text-white"
                                : "hover:bg-gray-200 text-gray-700"
                        }`}
                        onClick={() => setActiveTab("all")}
                    >
                        <UsersIcon className="w-4 h-4" />
                        <span className="text-sm font-medium">All Users</span>
                    </li>

                    <li
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition ${
                            activeTab === "add"
                                ? "bg-blue-500 text-white"
                                : "hover:bg-gray-200 text-gray-700"
                        }`}
                        onClick={() => setActiveTab("add")}
                    >
                        <UserPlus className="w-4 h-4" />
                        <span className="text-sm font-medium">Add User</span>
                    </li>

                </ul>
            </div>

            {/* BODY */}
            <div className="w-full h-[80%] bg-gray-200 rounded-lg shadow-lg flex items-center justify-center">

                {/* ================= ALL USERS ================= */}
                {activeTab === "all" ? (
                    <div className="w-full h-full overflow-y-auto bg-white/5 border border-white/10 rounded-2xl">

                        {/* SEARCH */}
                        <div className="relative w-[70%] mx-4 my-5">
                            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="search"
                                placeholder="Search users..."
                                className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>

                        {/* TABLE */}
                        <table className="w-full border">

                            <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
                                <tr>
                                    <th className="p-4 text-left border border-gray-300">ID</th>
                                    <th className="p-4 text-left border border-gray-300">Username</th>
                                    <th className="p-4 text-left border border-gray-300">Role</th>
                                    <th className="p-4 text-center border border-gray-300">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {userList.map((user) => (
                                    <tr key={user.id} className="border-t hover:bg-gray-50 transition">

                                        <td className="p-4 border border-gray-300">
                                            #{user.id}
                                        </td>

                                        <td className="p-4 border border-gray-300">
                                            {user.username}
                                        </td>

                                        <td className="p-4 border border-gray-300">
                                            <span className="flex items-center gap-2 text-blue-600 font-medium">
                                                <ShieldCheck size={16} />
                                                {user.role}
                                            </span>
                                        </td>

                                    <td className="p-4  border border-gray-300">

                                        <div className="flex justify-center gap-2">

                                            {/* EDIT */}
                                            <button
                                            onClick={() => handleEdit(user)}
                                            className="px-3 py-1 text-sm rounded-md bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                                            >
                                            Edit
                                            </button>

                                            {/* STATUS */}
                                            <button
                                            onClick={() => toggleStatus(user.id)}
                                            className={`px-3 py-1 text-sm rounded-md transition ${
                                                user.status === "Inactive"
                                                ? "bg-green-50 text-green-600 hover:bg-green-100"
                                                : "bg-red-50 text-red-600 hover:bg-red-100"
                                            }`}
                                            >
                                            {user.status === "Inactive"
                                                ? "Activate"
                                                : "Deactivate"}
                                            </button>

                                        </div>

                                    </td>

                                    </tr>
                                ))}
                            </tbody>

                        </table>

                    </div>

                ) : (

                    
                    <div className="w-full h-full flex flex-col items-center overflow-y-auto justify-center text-gray-500 p-5">

                        <p className="text-2xl text-black font-bold mt-15">
                            Add New User
                        </p>

                        {/* USERNAME */}
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Username"
                            className={`w-full p-3 mb-3 mt-5 border ${notFIll ? "border-red-500" : "border-gray-300"} border-gray-300 rounded-lg focus:outline-blue-500`}
                        />

                        {/* PASSWORD */}
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            className={`w-full p-3 mb-3 border ${notFIll ? "border-red-500" : "border-gray-300"} rounded-lg focus:outline-blue-500`}
                        />

                        {/* ROLE */}
                        <select
                            className={`w-full p-3 mb-4 border ${notFIll ? "border-red-500" : "border-gray-300"} rounded-lg`}
                            value={role}
                            onChange={(e) => handleRoleChange(e.target.value)}
                        >
                            <option value="">Select Role</option>
                            <option value="admin">Admin</option>
                            <option value="employee">Employee</option>
                        </select>

                        {/* PERMISSIONS */}
                        <div className="border w-full border-gray-200 rounded-lg p-4 mb-4">

                            <p className="font-semibold text-gray-700 mb-2">
                                Access Permissions
                            </p>

                            <div className="grid grid-cols-3 gap-3">

                                {[
                                    "users",
                                    "staffs",
                                    "customers",
                                    "appointments",
                                    "services",
                                    "products",
                                    "reports"
                                ].map((perm) => (
                                    <label key={perm} className="flex items-center gap-2 text-gray-600">
                                        <input
                                            type="checkbox"
                                            checked={permissions.includes(perm)}
                                            onChange={() => togglePermission(perm)}
                                        />
                                        {perm}
                                    </label>
                                ))}

                            </div>

                        </div>

                        {/* BUTTON */}
                        <button 
                            className="w-[50%] bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
                            onClick={createUser}
                        >
                            Create User
                        </button>

                    </div>

                )}

            </div>

        </section>
    );
};

export default Users;