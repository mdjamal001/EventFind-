import { Link } from "react-router-dom";
import { MapPinned, Ticket } from "lucide-react";

const HistoryCard = ({ item, index, imge }) => {
  const linkPath = item.ticketId
    ? `/ticket/${item.ticketId}`
    : `/events/event/${item._id}`;

  return (
    <div
      key={index}
      className="w-full group rounded-3xl border border-zinc-200/80 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
    >
      <Link to={linkPath} className="flex flex-col h-full">
        {/* IMAGE CONTAINER */}
        <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-zinc-100">
          <div className="absolute z-10 top-3 right-3">
            <span className="px-3 py-1 text-xs font-semibold rounded-xl bg-white/90 backdrop-blur-md text-violet-700 shadow-sm">
              {item.category || "Participated"}
            </span>
          </div>
          <img
            src={imge}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* CONTENT CONTAINER */}
        <div className="p-5 flex flex-col flex-1 justify-between space-y-3">
          <div>
            <h3 className="font-bold text-lg text-zinc-900 line-clamp-1 group-hover:text-violet-600 transition">
              {item.title}
            </h3>
            {item.date && (
              <p className="text-xs font-semibold text-violet-600 mt-1">
                {item.date} {item.time ? `• ${item.time}` : ""}
              </p>
            )}
            <p className="mt-2 text-sm text-zinc-600 line-clamp-2 leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 text-zinc-500 font-medium line-clamp-1">
              <MapPinned className="h-4 w-4 text-violet-500 shrink-0" />
              <span>{item.city ? `${item.city}, ${item.state}` : "Event Location"}</span>
            </div>
            <div className="flex items-center gap-1 font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-lg shadow-xs">
              <Ticket className="h-3.5 w-3.5" />
              <span>View Ticket</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default HistoryCard;
