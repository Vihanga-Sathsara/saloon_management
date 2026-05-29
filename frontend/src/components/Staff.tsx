import { CalendarCheck, HandCoins, ShieldCheck, UserPlus, UsersIcon } from "lucide-react";
import { useEffect, useState } from "react";

export default function Staff() {
    const [activeTab, setActiveTab] = useState("all");
    const [staffList, setStaffList] = useState<any[]>([]);
    const [selectedUser, setSelectedUser] = useState<any>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [name, setName] = useState("");
    const [position, setPosition] = useState("");
    const [salary, setSalary] = useState("");
    const [notFIll, setNotFill] = useState(false);
    const [weeklyLeaveDay, setWeeklyLeaveDay] = useState("");
    const [currentMonth, setCurrentMonth] = useState("");
    const [currentYear, setCurrentYear] = useState(0);
    const [dateCount, setDateCount] = useState(0);

    const months = [
        { month: "January",days: 31 },
        { month: "February", days: 28 },
        { month: "March", days: 31 },
        { month: "April", days: 30 },
        { month: "May", days: 31 },
        { month: "June", days: 30 },
        { month: "July", days: 31 },
        { month: "August", days: 31 },
        { month: "September", days: 30 },
        { month: "October", days: 31 },
        { month: "November", days: 30 },
        { month: "December", days: 31 }
    ];



  const now = new Date();

   const daysArray = Array.from(
    { length: dateCount },
    (_, index) => index + 1
  );
    
    const handleEdit = (user: any) => {
        setSelectedUser(user);
        setIsModalOpen(true);
    };

    useEffect(() => {
         const currentMonthName = now.toLocaleString("default", {
            month: "long",
        });
        const year = now.getFullYear();
        setCurrentYear(year);
        console.log(currentMonthName);
        setCurrentMonth(currentMonthName);
        const totalDays = new Date(year, now.getMonth() + 1, 0).getDate();
        setDateCount(totalDays);
        getStaffs();
    }, []);
    
        const getStaffs = async () => {
            try {
                const response = await fetch("http://localhost:3308/staff");
                const data = await response.json();
    
                if (data.status === "success") {
                    console.log("Fetched Staff:", data.staff);
                    setStaffList(data.staff);
                }
            } catch (error) {
                console.log("Error fetching staff:", error);
            }
        };

    const toggleStatus = async (id: number) => {
        try {

            const response = await fetch(
                "http://localhost:8000/toggle-status",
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
                getStaffs();
                alert("Staff status updated successfully!");
            }

        } catch (error) {
            console.log(error);
        }
    };  


    const addStaff = async () => {
        if (!name.trim() || !position.trim() || !salary.trim()) {
            alert("Please fill in all fields");
            setNotFill(true);
            return;
        }
        try {
            const response = await fetch(
                "http://localhost:3308/add-staff",  
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name: name.trim(),
                        position: position.trim(),
                        salary: salary.trim(),
                        weekly_leave_day: weeklyLeaveDay.trim(),
                    }),
                }
            );
            const data = await response.json();

            if (data.status === "success") {
                getStaffs();
                alert("Staff member added successfully!");
                setName("");
                setPosition("");
                setSalary("");
            }
        } catch (error) {
            console.log(error);
        }
    };


    return (
        <section className="w-full h-full flex flex-col items-start justify-start gap-5 p-5">
             <p className="text-3xl text-blue-700 font-bold">Staff Management</p>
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
                        <span className="text-sm font-medium">All Staff Members</span>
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
                        <span className="text-sm font-medium">Add Staff Member</span>
                    </li>
                    
                    <li
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition ${
                            activeTab === "attendance"
                                ? "bg-blue-500 text-white"
                                : "hover:bg-gray-200 text-gray-700"
                        }`}
                        onClick={() => setActiveTab("attendance")}
                    >
                        <CalendarCheck className="w-4 h-4" />
                        <span className="text-sm font-medium">Attendance</span>
                    </li>

                     <li
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition ${
                            activeTab === "salary"
                                ? "bg-blue-500 text-white"
                                : "hover:bg-gray-200 text-gray-700"
                        }`}
                        onClick={() => setActiveTab("salary")}
                    >
                        <HandCoins className="w-4 h-4" />
                        <span className="text-sm font-medium">Salary</span>
                    </li>
                </ul>
            </div>
            <div className="w-full h-[80%] bg-gray-200 rounded-lg shadow-lg flex items-center justify-center">
                {activeTab === "all" && 
                    <div className="w-full h-[80%] bg-gray-200 rounded-lg shadow-lg flex flex-col items-center justify-start p-4 overflow-y-auto">
                       
                            <table className="w-full border">

                            <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
                                <tr>
                                    <th className="p-4 text-left border border-gray-300">Name</th>
                                    <th className="p-4 text-left border border-gray-300">Position</th>
                                    <th className="p-4 text-left border border-gray-300">Salary</th>
                                    <th className="p-4 text-center border border-gray-300">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {staffList.map((staff) => (
                                    <tr key={staff.name} className="border-t hover:bg-gray-50 transition">

                                        <td className="p-4 border border-gray-300">
                                            {staff.name}
                                        </td>

                                        <td className="p-4 border border-gray-300">
                                            {staff.position}
                                        </td>

                                        <td className="p-4 border border-gray-300">
                                            <span className="flex items-center gap-2 text-blue-600 font-medium">
                                                {staff.salary}.00
                                            </span>
                                        </td>

                                    <td className="p-4  border border-gray-300">

                                        <div className="flex justify-center gap-2">

                                            {/* EDIT */}
                                            <button
                                            onClick={() => handleEdit(staff)}
                                            className="px-3 py-1 text-sm rounded-md bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                                            >
                                            Edit
                                            </button>

                                            {/* STATUS */}
                                            <button
                                            onClick={() => toggleStatus(staff.name)}
                                            className={`px-3 py-1 text-sm rounded-md transition ${
                                                staff.status === "Inactive"
                                                ? "bg-green-50 text-green-600 hover:bg-green-100"
                                                : "bg-red-50 text-red-600 hover:bg-red-100"
                                            }`}
                                            >
                                            {staff.status === "Inactive"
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
                
                }
                {activeTab === "add" && 
                    <div className="w-full h-full flex flex-col items-center overflow-y-auto justify-center text-gray-500 px-15">
                        <p className="text-2xl text-black font-bold mt-10 mb-5">
                            Add New Staff Member
                        </p>

                        <input
                        className={`w-full p-3 border ${notFIll ? "border-red-500" : "border-gray-300"} mb-3 rounded`}
                        placeholder="Staff Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                     <select
                            className={`w-full p-3 mb-4 border ${notFIll ? "border-red-500" : "border-gray-300"} rounded-lg`}
                            value={position}
                            onChange={(e) => setPosition(e.target.value)}
                        >
                            <option value="">Select Position</option>
                            <option value="stylish">Stylish</option>
                            <option value="other">Other</option>
                    </select>

                    <input
                        className={`w-full p-3 border ${notFIll ? "border-red-500" : "border-gray-300"} mb-3 rounded`}
                        placeholder="Add Basic Salary"
                        type="number"
                        value={salary}
                        onChange={(e) => setSalary(e.target.value)}
                    />

                    <select
                        className={`w-full p-3 mb-4 border ${notFIll ? "border-red-500" : "border-gray-300"} rounded-lg`}
                        value={weeklyLeaveDay}
                        onChange={(e) => setWeeklyLeaveDay(e.target.value)}
                    >
                        <option value="">Select Weekly Leave Day</option>
                        <option value="monday">Monday</option>
                        <option value="tuesday">Tuesday</option>
                        <option value="wednesday">Wednesday</option>
                        <option value="thursday">Thursday</option>
                        <option value="friday">Friday</option>
                    </select>

                    <button
                        onClick={addStaff}
                        className="w-[50%] bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
                    >
                        Save Staff
                    </button>
                    </div>
                }
                {activeTab === "attendance" && 
                    <div className="w-full h-[80%] bg-gray-200 rounded-lg shadow-lg flex flex-col items-center justify-start p-4 overflow-auto">  
                        <p className="text-2xl text-black font-bold mb-5"> Attendance for {currentMonth} {currentYear} </p> 
                        <div className="w-full overflow-x-auto">
                            <table className="min-w-max border border-gray-300">
                                <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
                                    <tr>
                                        <th className="w-40 p-4 text-left border border-gray-300">
                                            Month
                                        </th>

                                        {staffList.map((staff) => (
                                            <th
                                                key={staff.id}
                                                className="w-48 p-4 text-left border border-gray-300 whitespace-nowrap"
                                            >
                                                {staff.name}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
          {daysArray.map((day) => {
            const dateObj = new Date(currentYear, now.getMonth(), day);

            const dayName = dateObj.toLocaleDateString("en-US", {
              weekday: "long",
            });

            return (
              <tr key={day} className="hover:bg-gray-50">
                
                {/* Date */}
                <td className="border p-2 font-medium">
                  {day} {dayName}
                </td>

                {/* Staff attendance cells */}
                {staffList.map((staff) => (
                  <td
                    key={staff.id + day}
                    className="border p-2 text-center"
                  >
                    {/* future: P / A / L mark denna */}
                    -
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>

                            </table>
                        </div>
                    </div>
                }
                {activeTab === "salary" && <p className="text-lg text-gray-700">Salary</p>}
            </div>
        </section>
    );
}