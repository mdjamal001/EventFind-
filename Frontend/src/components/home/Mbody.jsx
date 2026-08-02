import EventCard from "../common/EventCard";
import { useEffect, useState } from "react";
import DropDownList from "../common/DropDownList";
import { Oval } from "react-loader-spinner";
import { Filter, SlidersHorizontal, MapPin } from "lucide-react";

const fetchData = async (query, setData, setLoading, setShowData) => {
  try {
    const response = await fetch("/api/data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(query),
    });
    const data = await response.json();
    setData(data);
    setShowData(data);
  } catch (error) {
    console.error("Error fetching events:", error);
  } finally {
    setLoading(false);
  }
};

const Mbody = ({ refresh = "", selectedCity = "All Locations" }) => {
  const Loptions = [
    { value: 1, label: "Telugu" },
    { value: 2, label: "Hindi" },
    { value: 3, label: "English" },
    { value: 4, label: "Tamil" },
  ];
  const Goptions = [
    { value: 1, label: "Nature" },
    { value: 2, label: "Games" },
    { value: 3, label: "philanthropy" },
    { value: 4, label: "Dance" },
    { value: 5, label: "Music" },
    { value: 6, label: "Art" },
    { value: 7, label: "Cultural" },
    { value: 8, label: "Other" },
  ];
  const Poptions = [
    { value: 1, label: "Rs 1000" },
    { value: 2, label: "Rs 100" },
    { value: 3, label: "Rs 10000" },
    { value: 4, label: "Rs 100000" },
  ];
  const Ooptions = [
    { value: 1, label: "Paid" },
    { value: 2, label: "Free" },
    { value: 3, label: "Voluntary" },
    { value: 4, label: "others" },
  ];

  const [lang, setLang] = useState([]);
  const [catg, setCatg] = useState([]);
  const [price, setPrice] = useState([]);
  const [type, setType] = useState([]);
  const [data, setData] = useState([]);
  const [showData, setShowData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let filtered = [...data];

    if (refresh && refresh.trim() !== "") {
      filtered = filtered.filter((item) =>
        item.title.toLowerCase().includes(refresh.toLowerCase())
      );
    }

    if (selectedCity && selectedCity !== "All Locations") {
      filtered = filtered.filter(
        (item) =>
          item.city?.toLowerCase() === selectedCity.toLowerCase() ||
          item.state?.toLowerCase() === selectedCity.toLowerCase()
      );
    }

    setShowData(filtered);
  }, [refresh, selectedCity, data]);

  useEffect(() => {
    const query = {
      language: lang,
      category: catg,
      prices: price,
      type: type,
    };

    fetchData(query, setData, setLoading, setShowData);
  }, [lang, catg, price, type]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* FILTER BAR CONTAINER */}
      <div className="bg-white/80 backdrop-blur-xl border border-zinc-200/80 rounded-3xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-violet-700 uppercase tracking-wider shrink-0">
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
            <DropDownList
              options={Loptions}
              placeHolder={"Language"}
              ret={setLang}
            />
            <DropDownList
              options={Goptions}
              placeHolder={"Category"}
              ret={setCatg}
            />
            <DropDownList
              options={Poptions}
              placeHolder={"Price Range"}
              ret={setPrice}
            />
            <DropDownList
              options={Ooptions}
              placeHolder={"Type"}
              ret={setType}
            />
          </div>
        </div>

        {selectedCity && selectedCity !== "All Locations" && (
          <div className="mt-3 pt-3 border-t border-zinc-100 flex items-center gap-2 text-xs font-semibold text-violet-600">
            <MapPin className="h-3.5 w-3.5" />
            Showing events in <span className="underline">{selectedCity}</span>
          </div>
        )}
      </div>

      {/* EVENTS GRID */}
      {!loading ? (
        showData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {showData.map((item, index) => {
              return (
                <EventCard
                  page={"events"}
                  item={item}
                  key={index}
                  imge={item.coverImagePath}
                  index={index}
                />
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-white/50 rounded-3xl border border-dashed border-zinc-300 text-center">
            <div className="h-16 w-16 rounded-full bg-violet-100 flex items-center justify-center text-violet-600 mb-4 text-2xl">
              🔍
            </div>
            <h3 className="text-xl font-bold text-zinc-800">No Events Found</h3>
            <p className="text-zinc-500 mt-1 max-w-sm text-sm">
              Try adjusting your search keywords, location choices, or filter dropdown options.
            </p>
          </div>
        )
      ) : (
        <div className="w-full py-24 flex justify-center items-center">
          <Oval width="100" height="100" color="var(--primaryColor)" secondaryColor="var(--secondaryColor)" visible={true} />
        </div>
      )}
    </div>
  );
};

export default Mbody;
