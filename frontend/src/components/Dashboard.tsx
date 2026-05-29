import { useEffect, useState } from "react";
import Users from "./Users";
import  { UserIcon} from "lucide-react";
import {
  UsersIcon,
  UserCheck,
  UserCog,
  Calendar,
  Scissors,
  ShoppingBag,
  BarChart3,
} from "lucide-react";
import Staff from "./Staff";

export default function AdminDashboard() {

    const [time, setTime] = useState(new Date());
    const [activeMenu, setActiveMenu] = useState("dashboard");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

        useEffect(() => {

            const interval = setInterval(() => {
            setTime(new Date());
            }, 1000);

            return () => clearInterval(interval);

        }, []);

    const accessLevel = user.permissions || {};    

  return (
    <>
        <section className="w-screen h-screen bg-white flex items-center justify-center">
            <section className="w-[20%] h-full bg-linear-to-br from-black via-gray-900 to-black">
                    <div className="text-white flex flex-col items-center justify-start p-10 mt-10">
                        <div className="flex flex-col items-center justify-center mb-7">
                            <UserIcon className="w-25 h-25 mb-4" />
                            <p className="text-xl font-bold">{user.username}</p>
                            <p className="text-sm font-semibold">{user.role}</p>
                        </div>
                        <ul className="space-y-2 text-gray-200">

                            {accessLevel.users && (
                                <li onClick={() => setActiveMenu("users")} className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded cursor-pointer">
                                    <UsersIcon className="w-4 h-4" />
                                    Manage Users
                                </li>
                            )}
                            {accessLevel.staffs && (
                                <li onClick={() => setActiveMenu("staffs")} className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded cursor-pointer">
                                    <UserCog className="w-4 h-4" />
                                    Manage Staffs
                                </li>
                            )}
                            {accessLevel.customers && (
                                <li onClick={() => setActiveMenu("customers")} className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded cursor-pointer">
                                    <UserCheck className="w-4 h-4" />
                                    Manage Customers
                                </li>
                            )}
                            {accessLevel.appointments && (
                                <li onClick={() => setActiveMenu("appointments")} className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded cursor-pointer">
                                    <Calendar className="w-4 h-4" />
                                    Manage Appointments
                                </li>
                            )}
                            {accessLevel.services && (
                                <li onClick={() => setActiveMenu("services")} className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded cursor-pointer">
                                    <Scissors className="w-4 h-4" />
                                    Manage Services
                                </li>
                            )}
                            {accessLevel.products && (
                                <li onClick={() => setActiveMenu("products")} className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded cursor-pointer">
                                    <ShoppingBag className="w-4 h-4" />
                                    Manage Products
                                </li>
                            )}
                            {accessLevel.reports && (
                                <li onClick={() => setActiveMenu("reports")} className="flex items-center gap-2 hover:bg-gray-700 p-2 rounded cursor-pointer">
                                    <BarChart3 className="w-4 h-4" />
                                    View Reports
                                </li>
                            )}

                        </ul>
                    </div>
                   
            </section>
            <section className="w-[80%] h-full bg-gray-100 flex flex-col items-center justify-center">
                <section className="w-full h-[10%] bg-white rounded-lg shadow-lg flex items-center justify-end">
                   <div className="flex flex-col items-end justify-center px-5">
                    <span className="text-sm text-gray-600">
                        {time.toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        })}
                    </span>
                    <p className="text-sm font-bold text-black tracking-wider">
                        {time.toLocaleTimeString("en-US", {
                            hour: "2-digit",
                            minute: "2-digit",
                            second: "2-digit",
                        })}
                    </p>
                   </div>
                </section>
                <section className="w-full h-[90%] bg-gray-100 rounded-lg shadow-lg flex items-center justify-center">
                    <div className="w-[95%] h-[90%] flex items-center justify-center">
                        {activeMenu === "users" && accessLevel.users && <Users />}
                        {activeMenu === "staffs" && accessLevel.staffs && <Staff />}
                        {/* {activeMenu === "customers" && accessLevel.customers && <Customers />}
                        {activeMenu === "appointments" && accessLevel.appointments && <Appointments />}
                        {activeMenu === "services" && accessLevel.services && <Services />}
                        {activeMenu === "products" && accessLevel.products && <Products />}
                        {activeMenu === "reports" && accessLevel.reports && <Reports />} */}
                    </div>
                </section>
            </section>
        </section>
    </>
  );
}