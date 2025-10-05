"use client";
import React from "react";

const Announcements = () => {
  return (
    <>
      <div className="bg-white p-4 rounded-md">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">Announcements</h1>
          <span className="text-xs text-gray-400">View All</span>
        </div>
        <div className="flex flex-col gap-4 mt-4">
          <div className="bg-lamaSkyLight rounded-md p-4">
            <div className="flex justify-between items-center">
                <h2 className="font-medium">Lorem ipsum dolor sit.</h2>
                <span className="text-xs text-gray-400 bg-white rounded-md px-1 py-1">2025-10-03</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum quam accusantium necessitatibus ipsa enim.</p>
          </div>
          <div className="bg-lamaPurpleLight rounded-md p-4">
            <div className="flex justify-between items-center">
                <h2 className="font-medium">Lorem ipsum dolor sit.</h2>
                <span className="text-xs text-gray-400 bg-white rounded-md px-1 py-1">2025-10-03</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum quam accusantium necessitatibus ipsa enim.</p>
          </div>
          <div className="bg-lamaYellowLight rounded-md p-4">
            <div className="flex justify-between items-center">
                <h2 className="font-medium">Lorem ipsum dolor sit.</h2>
                <span className="text-xs text-gray-400 bg-white rounded-md px-1 py-1">2025-10-03</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum quam accusantium necessitatibus ipsa enim.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Announcements;
