import { Link } from "react-router-dom";
import { MapPinned, Tag, Ticket, Tickets } from "lucide-react";

const EventCard = ({ page, item, index, imge }) => {
  const todayStr = new Date().toISOString().slice(0, 10);
  const isExpired = item.date && item.date < todayStr;
  const availableTickets = (item.totaltickets || 0) - (item.tickets || 0);

  return (
    <div
      key={index}
      className={`w-full group rounded-3xl border border-zinc-200/80 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col ${isExpired ? "opacity-80" : ""
        }`}
    >
      <Link to={`/${page}/event/${item._id}`} className="flex flex-col h-full">
        {/* IMAGE CONTAINER */}
        <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-zinc-100">
          {isExpired && (
            <div className="absolute z-10 top-3 left-3">
              <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-xl bg-red-600/90 backdrop-blur-md text-white shadow-md">
                Expired
              </span>
            </div>
          )}
          <div className="absolute z-10 top-3 right-3">
            <span className="px-3 py-1 text-xs font-semibold rounded-xl bg-white/90 backdrop-blur-md text-violet-700 shadow-sm">
              {item.category || "Event"}
            </span>
          </div>
          <img
            src={imge}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* CONTENT */}
        <div className="p-5 flex flex-col flex-1 justify-between space-y-3">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-bold text-lg text-zinc-900 line-clamp-1 group-hover:text-violet-600 transition">
                {item.title}
              </h3>
            </div>
            <p className="text-xs font-semibold text-violet-600 mt-1">
              {item.date} {item.time ? `• ${item.time}` : ""}
            </p>
            <p className="mt-2 text-sm text-zinc-600 line-clamp-2 leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500 font-medium">
            <div className="flex items-center gap-1.5 line-clamp-1">
              <MapPinned className="h-4 w-4 text-violet-500 shrink-0" />
              <span>{item.city}, {item.state}</span>
            </div>
            <div className="flex items-center gap-1 font-semibold text-zinc-700">
              <Ticket className="h-4 w-4 text-violet-500 shrink-0" />
              <span>{availableTickets > 0 ? `${availableTickets} left` : "Sold Out"}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};
export default EventCard;

