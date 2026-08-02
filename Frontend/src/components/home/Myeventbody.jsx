import itemImage from "../../assets/icon3.jpg";
import itemImage2 from "../../assets/icon.avif";
import { Link } from "react-router-dom";
import EventCard from "../common/EventCard";
import { useEffect } from "react";
import { useState } from "react";
import DropDownList from "../common/DropDownList";
const fetchData = async (query, setData) => {
  console.log(query);
  await fetch("/api/data", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(query),
  })
    .then((response) => response.json())
    .then((data) => {
      setData(data);
      console.log("My EVents Data: " + data);
    })
    .catch((error) => console.error("Error :", error));
};

const Myeventbody = ({ user_id, timeFilter = "all" }) => {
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
    { value: 2, label: "Voluntary" },
    { value: 3, label: "Paying" },
    { value: 4, label: "others" },
  ];
  const [lang, setLang] = useState([]);
  const [catg, setCatg] = useState([]);
  const [price, setPrice] = useState([]);
  const [type, setType] = useState([]);
  const [data, setData] = useState([]);

  useEffect(() => {
    const query = {
      language: lang,
      category: catg,
      prices: price,
      type: type,
      user_id: user_id,
    };
    fetchData(query, setData);
  }, [lang, catg, price, type, user_id]);

  const todayStr = new Date().toISOString().slice(0, 10);
  const displayData = data.filter((item) => {
    if (timeFilter === "active") return !item.date || item.date >= todayStr;
    if (timeFilter === "past") return item.date && item.date < todayStr;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center gap-4 bg-zinc-50 p-4 rounded-2xl border border-zinc-200/80">
        <div className="text-sm font-bold uppercase tracking-wider text-violet-700 min-w-24">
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
            placeHolder={"Genre"}
            ret={setCatg}
          />
          <DropDownList
            options={Poptions}
            placeHolder={"Prices"}
            ret={setPrice}
          />
          <DropDownList
            options={Ooptions}
            placeHolder={"Others"}
            ret={setType}
          />
        </div>
      </div>

      {displayData.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayData.map((item, index) => {
            return (
              <EventCard
                page={"hostevents"}
                item={item}
                key={index}
                imge={item.coverImagePath}
                index={index}
              />
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 px-4 bg-zinc-50/50 rounded-3xl border border-dashed border-zinc-300 text-center">
          <div className="h-16 w-16 rounded-full bg-violet-100 flex items-center justify-center text-violet-600 mb-4">
            📅
          </div>
          <h3 className="text-xl font-bold text-zinc-800">No Events Found</h3>
          <p className="text-zinc-500 mt-1 max-w-md text-sm">
            There are no events hosted under this filter selection yet. Host a new event to get started!
          </p>
        </div>
      )}
    </div>
  );
};

export default Myeventbody;

