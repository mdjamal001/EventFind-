import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import uploadimage from "../assets/uploadimage.png";
import { fetchWithAuth } from "../utils/api";
import { Oval } from "react-loader-spinner";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Tag, 
  Ticket, 
  Users, 
  FileText, 
  Image as ImageIcon, 
  Sparkles,
  ArrowLeft
} from "lucide-react";

function EditEventPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [coverImageurl, setCoverImageUrl] = useState(null);
  const [coverImage, setCoverImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const defaulteventform = {
    title: "",
    category: "",
    language: "",
    state: "",
    city: "",
    date: "",
    time: "",
    duration: "",
    eventType: "paid",
    price: 0,
    totaltickets: 0,
    volunteersEnabled: false,
    volunteersRequiredCount: 0,
    termsandconditions: "",
    description: "",
  };

  const [eventform, setEventForm] = useState(defaulteventform);

  useEffect(() => {
    fetch(`/api/data/${id}`)
      .then((res) => res.json())
      .then((d) => {
        const ev = d.eventData;
        if (ev) {
          setEventForm({
            title: ev.title || "",
            category: ev.category || "",
            language: ev.language || "",
            state: ev.state || "",
            city: ev.city || "",
            date: ev.date || "",
            time: ev.time || "",
            duration: ev.duration || "",
            eventType: ev.eventType || "paid",
            price: ev.price || 0,
            totaltickets: ev.totaltickets || 0,
            volunteersEnabled: ev.volunteers?.enabled || false,
            volunteersRequiredCount: ev.volunteers?.requiredCount || 0,
            termsandconditions: Array.isArray(ev.termsandconditions)
              ? ev.termsandconditions.join("\n")
              : ev.termsandconditions || "",
            description: ev.description || "",
          });
          setCoverImageUrl(ev.coverImagePath || null);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const termsArray = typeof eventform.termsandconditions === "string"
      ? eventform.termsandconditions
          .split("\n")
          .map((s) => s.trim())
          .filter((s) => s.length > 0)
      : eventform.termsandconditions;

    const data = new FormData();
    data.append("title", eventform.title);
    data.append("category", eventform.category);
    data.append("language", eventform.language);
    data.append("state", eventform.state);
    data.append("city", eventform.city);
    data.append("date", eventform.date);
    data.append("time", eventform.time);
    data.append("duration", eventform.duration);
    data.append("eventType", eventform.eventType);
    data.append("price", eventform.eventType === "free" ? 0 : eventform.price);
    data.append("totaltickets", eventform.totaltickets);
    data.append("volunteersEnabled", eventform.volunteersEnabled);
    data.append("volunteersRequiredCount", eventform.volunteersRequiredCount);
    data.append("termsandconditions", JSON.stringify(termsArray));
    data.append("description", eventform.description);

    if (coverImage) {
      data.append("coverImage", coverImage);
    }

    try {
      const res = await fetchWithAuth(`/api/createevent/${id}`, {
        method: "PUT",
        body: data,
      });

      const result = await res.json();

      if (!res.ok) {
        alert(result.msg || "Failed to update event");
        return;
      }

      alert("Event updated successfully!");
      navigate(`/hostevents/event/${id}`);
    } catch (err) {
      console.error(err);
      alert("Error updating event: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const HandleCoverImg = (e) => {
    try {
      const file = e.target.files[0];
      if (file) {
        setCoverImage(file);
        const imagePath = URL.createObjectURL(file);
        setCoverImageUrl(imagePath);
      }
    } catch (e) {
      console.log("Image not selected", e);
    }
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    if (name === "eventType") {
      setEventForm({
        ...eventform,
        eventType: value,
        price: value === "free" ? 0 : eventform.price,
      });
      return;
    }

    setEventForm({
      ...eventform,
      [name]: type === "number" ? Number(value) : value,
    });
  };

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-zinc-50">
        <Oval width="100" height="100" color="var(--primaryColor)" secondaryColor="var(--secondaryColor)" visible />
      </div>
    );
  }

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-gradient-to-b from-purple-50/50 via-white to-blue-50/30 py-6 sm:py-10 px-4 sm:px-8">
      <div className="max-w-4xl w-full mx-auto">



        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-zinc-600 hover:text-zinc-900 font-semibold mb-6 transition cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        {/* HEADER BADGE */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-100 text-violet-700 text-sm font-semibold mb-3">
            <Sparkles className="h-4 w-4" /> Edit Event
          </div>
          <h1 className="text-4xl font-extrabold text-zinc-900 tracking-tight sm:text-5xl">
            Update Event Details
          </h1>
          <p className="mt-3 text-lg text-zinc-600 max-w-xl mx-auto">
            Modify event info, timings, capacity, or volunteer details.
          </p>
        </div>

        {/* FORM CONTAINER */}
        <div className="bg-white/80 backdrop-blur-xl border border-zinc-200/80 rounded-3xl p-6 sm:p-10 shadow-xl shadow-purple-900/5">
          <form className="space-y-8" onSubmit={handleSubmit}>

            {/* SECTION 1: BASIC INFORMATION */}
            <div>
              <div className="flex items-center gap-2 pb-3 mb-6 border-b border-zinc-200">
                <Tag className="h-5 w-5 text-violet-600" />
                <h2 className="text-xl font-bold text-zinc-900">Basic Information</h2>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={eventform.title}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 outline-none text-zinc-900 transition"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-zinc-700 mb-1.5">
                      Category *
                    </label>
                    <select
                      name="category"
                      value={eventform.category}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 outline-none text-zinc-900 transition bg-white"
                      required
                    >
                      <option value="">Select Category</option>
                      <option value="Tech">Tech</option>
                      <option value="Cultural">Cultural</option>
                      <option value="Art">Art</option>
                      <option value="Medical">Medical</option>
                      <option value="Music">Music</option>
                      <option value="Dance">Dance</option>
                      <option value="Business">Business</option>
                      <option value="Pharma">Pharma</option>
                      <option value="Games">Games</option>
                      <option value="Nature">Nature</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-zinc-700 mb-1.5">
                      Language *
                    </label>
                    <select
                      name="language"
                      value={eventform.language}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 outline-none text-zinc-900 transition bg-white"
                      required
                    >
                      <option value="">Select Language</option>
                      <option value="English">English</option>
                      <option value="Telugu">Telugu</option>
                      <option value="Hindi">Hindi</option>
                      <option value="Tamil">Tamil</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 2: DATE & LOCATION */}
            <div>
              <div className="flex items-center gap-2 pb-3 mb-6 border-b border-zinc-200">
                <MapPin className="h-5 w-5 text-violet-600" />
                <h2 className="text-xl font-bold text-zinc-900">Date, Time & Location</h2>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-zinc-700 mb-1.5">
                      State *
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={eventform.state}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 outline-none text-zinc-900 transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-zinc-700 mb-1.5">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={eventform.city}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 outline-none text-zinc-900 transition"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-zinc-700 mb-1.5">
                      Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={eventform.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 outline-none text-zinc-900 transition bg-white"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-zinc-700 mb-1.5">
                      Time *
                    </label>
                    <input
                      type="time"
                      name="time"
                      value={eventform.time}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 outline-none text-zinc-900 transition bg-white"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-zinc-700 mb-1.5">
                      Duration *
                    </label>
                    <input
                      type="text"
                      name="duration"
                      value={eventform.duration}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 outline-none text-zinc-900 transition"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 3: COVER IMAGE */}
            <div>
              <div className="flex items-center gap-2 pb-3 mb-6 border-b border-zinc-200">
                <ImageIcon className="h-5 w-5 text-violet-600" />
                <h2 className="text-xl font-bold text-zinc-900">Cover Image</h2>
              </div>

              <div className="relative border-2 border-dashed border-zinc-300 hover:border-violet-500 rounded-3xl p-6 text-center transition group bg-zinc-50/50">
                {coverImageurl ? (
                  <div className="relative h-64 w-full overflow-hidden rounded-2xl">
                    <img src={coverImageurl} alt="Cover preview" className="w-full h-full object-cover" />
                    <label htmlFor="selectcover" className="absolute inset-0 bg-black/40 text-white font-semibold flex items-center justify-center opacity-0 hover:opacity-100 transition cursor-pointer">
                      Click to change image
                    </label>
                  </div>
                ) : (
                  <label htmlFor="selectcover" className="cursor-pointer block py-8">
                    <div className="flex justify-center mb-3">
                      <div className="h-14 w-14 rounded-full bg-violet-100 flex items-center justify-center text-violet-600 group-hover:scale-110 transition">
                        <ImageIcon className="h-7 w-7" />
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-violet-600 hover:underline">
                      Click to upload new cover image
                    </span>
                  </label>
                )}
                <input
                  type="file"
                  accept="image/*"
                  id="selectcover"
                  className="hidden"
                  onChange={HandleCoverImg}
                />
              </div>
            </div>

            {/* SECTION 4: PRICING & CAPACITY */}
            <div>
              <div className="flex items-center gap-2 pb-3 mb-6 border-b border-zinc-200">
                <Ticket className="h-5 w-5 text-violet-600" />
                <h2 className="text-xl font-bold text-zinc-900">Pricing & Capacity</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Event Type *
                  </label>
                  <select
                    name="eventType"
                    value={eventform.eventType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 outline-none text-zinc-900 transition bg-white"
                    required
                  >
                    <option value="paid">Paid Event</option>
                    <option value="free">Free Event</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Ticket Price (₹) *
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={eventform.eventType === "free" ? 0 : eventform.price}
                    onChange={handleChange}
                    disabled={eventform.eventType === "free"}
                    className={`w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 outline-none text-zinc-900 transition ${
                      eventform.eventType === "free" ? "bg-zinc-100 text-zinc-400 cursor-not-allowed" : "bg-white"
                    }`}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Total Tickets Available *
                  </label>
                  <input
                    type="number"
                    name="totaltickets"
                    value={eventform.totaltickets}
                    onChange={handleChange}
                    min={1}
                    className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 outline-none text-zinc-900 transition"
                    required
                  />
                </div>
              </div>
            </div>

            {/* SECTION 5: VOLUNTEERS */}
            <div>
              <div className="flex items-center gap-2 pb-3 mb-6 border-b border-zinc-200">
                <Users className="h-5 w-5 text-violet-600" />
                <h2 className="text-xl font-bold text-zinc-900">Volunteer Recruitment</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Enable Volunteer Applications?
                  </label>
                  <select
                    value={eventform.volunteersEnabled}
                    onChange={(e) =>
                      setEventForm({
                        ...eventform,
                        volunteersEnabled: e.target.value === "true",
                      })
                    }
                    className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 outline-none text-zinc-900 transition bg-white"
                  >
                    <option value={false}>No</option>
                    <option value={true}>Yes</option>
                  </select>
                </div>

                {eventform.volunteersEnabled && (
                  <div>
                    <label className="block text-sm font-semibold text-zinc-700 mb-1.5">
                      Volunteers Required *
                    </label>
                    <input
                      type="number"
                      min={1}
                      name="volunteersRequiredCount"
                      value={eventform.volunteersRequiredCount}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 outline-none text-zinc-900 transition"
                      required={eventform.volunteersEnabled}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* SECTION 6: DESCRIPTION & TERMS */}
            <div>
              <div className="flex items-center gap-2 pb-3 mb-6 border-b border-zinc-200">
                <FileText className="h-5 w-5 text-violet-600" />
                <h2 className="text-xl font-bold text-zinc-900">Details & Guidelines</h2>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Description *
                  </label>
                  <textarea
                    rows={4}
                    name="description"
                    value={eventform.description}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 outline-none text-zinc-900 transition"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Terms & Conditions (Separate line by line)
                  </label>
                  <textarea
                    rows={3}
                    name="termsandconditions"
                    value={eventform.termsandconditions}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl border border-zinc-300 focus:border-violet-600 focus:ring-4 focus:ring-violet-100 outline-none text-zinc-900 transition"
                  />
                </div>
              </div>
            </div>

            {/* SUBMIT BUTTONS */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-4 px-6 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold text-lg shadow-xl shadow-violet-500/25 transition duration-200 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? "Saving Changes..." : "Save Changes"}
              </button>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="py-4 px-8 rounded-2xl bg-zinc-200 hover:bg-zinc-300 text-zinc-700 font-bold text-lg transition cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditEventPage;
