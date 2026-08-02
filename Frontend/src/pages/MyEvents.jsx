import React, { useEffect, useState } from "react";
import Myeventbody from "../components/home/Myeventbody";
import { Link } from "react-router-dom";
import { Calendar, PlusCircle, Sparkles, LayoutGrid } from "lucide-react";

const MyEvents = () => {
  const [user_id, setUserId] = useState("");
  const [timeFilter, setTimeFilter] = useState("all");

  useEffect(() => {
    const id = localStorage.getItem("id");
    setUserId(id);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50/40 via-white to-blue-50/30 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* HERO HEADER */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-700 p-8 sm:p-10 text-white shadow-xl shadow-indigo-900/10">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold uppercase tracking-wider text-purple-100 mb-3">
                <Sparkles className="h-3.5 w-3.5" /> Organizer Dashboard
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                My Hosted Events
              </h1>
              <p className="mt-2 text-purple-100/90 text-sm sm:text-base max-w-xl">
                Monitor attendee registrations, approve volunteer applications, edit details, or scan QR passes for check-in verification.
              </p>
            </div>

            <div>
              <Link to="/hostnew">
                <button className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-violet-700 hover:bg-purple-50 font-bold text-sm shadow-lg hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer">
                  <PlusCircle className="h-5 w-5 text-violet-600" />
                  Host New Event
                </button>
              </Link>
            </div>
          </div>

          {/* BACKGROUND DECORATION PATTERN */}
          <div className="absolute -right-10 -bottom-10 h-64 w-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="absolute left-1/2 -top-10 h-48 w-48 rounded-full bg-purple-400/20 blur-2xl pointer-events-none" />
        </div>

        {/* CONTROLS & FILTER BAR */}
        <div className="bg-white/80 backdrop-blur-xl border border-zinc-200/80 rounded-3xl p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* TIME STATUS TABS */}
            <div className="flex items-center gap-2 p-1.5 bg-zinc-100/80 rounded-2xl w-full sm:w-auto">
              <button
                onClick={() => setTimeFilter("all")}
                className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
                  timeFilter === "all"
                    ? "bg-violet-600 text-white shadow-md shadow-violet-500/20"
                    : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50"
                }`}
              >
                All Events
              </button>
              <button
                onClick={() => setTimeFilter("active")}
                className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
                  timeFilter === "active"
                    ? "bg-violet-600 text-white shadow-md shadow-violet-500/20"
                    : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50"
                }`}
              >
                Active / Upcoming
              </button>
              <button
                onClick={() => setTimeFilter("past")}
                className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
                  timeFilter === "past"
                    ? "bg-violet-600 text-white shadow-md shadow-violet-500/20"
                    : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50"
                }`}
              >
                Past / Expired
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              <LayoutGrid className="h-4 w-4 text-violet-600" /> Managed Events
            </div>
          </div>

          {/* EVENT LIST BODY */}
          <div className="mt-6">
            <Myeventbody user_id={user_id} timeFilter={timeFilter} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default MyEvents;
