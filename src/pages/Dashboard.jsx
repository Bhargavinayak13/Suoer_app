
import React from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import {
  ProfileWidget,
  WeatherWidget,
  TimerWidget,
  NotesWidget,
  NewsWidget,
} from "../components/DashboardWidgets";

const Dashboard = () => {
  const navigate = useNavigate();

  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-12 gap-6">

          {/* LEFT */}
          <div className="col-span-5 flex flex-col gap-5">

            <ProfileWidget
              user={user}
              categories={categories}
            />

            <WeatherWidget />

            <TimerWidget />

          </div>

          {/* NOTES */}
          <div className="col-span-3">
            <NotesWidget />
          </div>

          {/* NEWS */}
          <div className="col-span-4">
            <NewsWidget />
          </div>

        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={() => navigate("/movies")}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-2 rounded-full font-bold"
          >
            Browse
          </button>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;