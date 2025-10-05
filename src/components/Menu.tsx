const menuItems = [
  {
    title: "MENU",
    items: [
      {
        icon: "/home.png",
        label: "Home",
        href: "/",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: "/teacher.png",
        label: "Teachers",
        href: "/list/teachers",
        visible: ["admin", "teacher"],
      },
      {
        icon: "/student.png",
        label: "Students",
        href: "/list/students",
        visible: ["admin", "teacher"],
      },
      {
        icon: "/parent.png",
        label: "Parents",
        href: "/list/parents",
        visible: ["admin", "teacher"],
      },
      {
        icon: "/subject.png",
        label: "Subjects",
        href: "/list/subjects",
        visible: ["admin"],
      },
      {
        icon: "/class.png",
        label: "Classes",
        href: "/list/classes",
        visible: ["admin", "teacher"],
      },
      {
        icon: "/lesson.png",
        label: "Lessons",
        href: "/list/lessons",
        visible: ["admin", "teacher"],
      },
      {
        icon: "/exam.png",
        label: "Exams",
        href: "/list/exams",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: "/assignment.png",
        label: "Assignments",
        href: "/list/assignments",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: "/result.png",
        label: "Results",
        href: "/list/results",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: "/attendance.png",
        label: "Attendance",
        href: "/list/attendance",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: "/calendar.png",
        label: "Events",
        href: "/list/events",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: "/message.png",
        label: "Messages",
        href: "/list/messages",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: "/announcement.png",
        label: "Announcements",
        href: "/list/announcements",
        visible: ["admin", "teacher", "student", "parent"],
      },
    ],
  },
  {
    title: "OTHER",
    items: [
      {
        icon: "/profile.png",
        label: "Profile",
        href: "/profile",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: "/setting.png",
        label: "Settings",
        href: "/settings",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: "/logout.png",
        label: "Logout",
        href: "/logout",
        visible: ["admin", "teacher", "student", "parent"],
      },
    ],
  },
];

import { role } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Menu = () => {
  return (
    <div className="mt-4 text-sm ">
      {menuItems.map((item) => (
        <div className="flex flex-col gap-2" key={item.title}>
          <span className="hidden lg:block text-gray-400 font-light my-4">
            {item.title}
          </span>
          {item.items.map((subItem) => {
            if (subItem.visible.includes(role)) {
              return (
                <Link
                  href={subItem.href}
                  key={subItem.label}
                  className="flex items-center justify-center lg:justify-start gap-4 lg:text-gray-500 py-2 md:px-2 rounded-md hover:bg-lamaSkyLight"
                >
                  <Image src={subItem.icon} alt="" width={20} height={20} />
                  <span className="hidden lg:block">{subItem.label}</span>
                </Link>
              );
            }
          })}
        </div>
      ))}
    </div>
  );
};

export default Menu;

// Menu for Cafe Saas Project
// import React from "react";

// const Menu = () => {
//   return (
//     <>
//       <nav className="p-3 space-y-1">
//         <a
//           href="dashboard.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-chart-line w-5 text-blue-500"></i>
//           <span className="ml-3">Dashboard</span>
//         </a>
//         <a
//           href="order.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-utensils w-5 text-gray-500"></i>
//           <span className="ml-3">Orders</span>
//         </a>
//         <a
//           href="reports.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-chart-bar w-5 text-purple-500"></i>
//           <span className="ml-3">Reports</span>
//         </a>
//         <a
//           href="menu_management.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-book-open w-5 text-orange-500"></i>
//           <span className="ml-3">Menu</span>
//         </a>
//         <a
//           href="recipes.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-seedling w-5 text-green-600"></i>
//           <span className="ml-3">Recipes</span>
//         </a>
//         <a
//           href="stock_levels.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-boxes w-5 text-yellow-600"></i>
//           <span className="ml-3">Stock</span>
//         </a>
//         <a
//           href="inventory_items.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-cube w-5 text-purple-600"></i>
//           <span className="ml-3">Inventory Items</span>
//         </a>
//         <a
//           href="suppliers.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-truck w-5 text-indigo-600"></i>
//           <span className="ml-3">Suppliers</span>
//         </a>
//         <a
//           href="purchases.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-shopping-cart w-5 text-pink-600"></i>
//           <span className="ml-3">Purchases</span>
//         </a>
//         <a
//           href="expenses.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-receipt w-5 text-red-600"></i>
//           <span className="ml-3">Expenses</span>
//         </a>
//         <a
//           href="payment_management.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-cash-register w-5 text-green-600"></i>
//           <span className="ml-3">Payments</span>
//         </a>
//         <a
//           href="admin_shift_management.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-user-clock w-5 text-blue-600"></i>
//           <span className="ml-3">Shifts</span>
//         </a>
//         <a
//           href="users.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-users-cog w-5 text-cyan-600"></i>
//           <span className="ml-3">Users</span>
//         </a>
//         <a
//           href="employee_management.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-user-tie w-5 text-emerald-600"></i>
//           <span className="ml-3">Employee Management</span>
//         </a>
//         <a
//           href="branches.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-building w-5 text-gray-600"></i>
//           <span className="ml-3">Branches</span>
//         </a>
//         <a
//           href="bank_accounts.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-university w-5 text-indigo-600"></i>
//           <span className="ml-3">Bank Accounts</span>
//         </a>
//         <a
//           href="admin_credit_sales.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-credit-card w-5 text-yellow-600"></i>
//           <span className="ml-3">Credit Sales</span>
//         </a>
//         <a
//           href="admin_tax_settings.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-percentage w-5 text-red-600"></i>
//           <span className="ml-3">Tax Settings</span>
//         </a>
//         <a
//           href="logout.php"
//           className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
//         >
//           <i className="fas fa-sign-out-alt w-5 text-gray-500"></i>
//           <span className="ml-3">Logout</span>
//         </a>
//       </nav>
//     </>
//   );
// };

// export default Menu;
