import {
  Calendar,
  Clock,
  Grid3x2,
  IndianRupee,
  MapPin,
  Ticket,
  TicketCheck,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Oval } from "react-loader-spinner";
import { fetchWithAuth } from "../utils/api";

const getData = async (id, setData, setRegistered, setLoading) => {
  try {
    const res = await fetch(`/api/data/${id}`);
    const eventData = (await res.json()).eventData;

    const registrationRes = await fetchWithAuth(`/userevent/check/${id}`);

    if (registrationRes.status === 404) {
      setRegistered(false);
      setData(eventData);
      setLoading(false);
      return;
    }

    const registrationData = await registrationRes.json();

    if (!registrationRes.ok) {
      setRegistered(false);
      setData(eventData);
    } else {
      setRegistered(true);
      setData({
        ...eventData,
        registrationId: registrationData.userEvent._id,
        role: registrationData.userEvent.role,
        qrData: registrationData.userEvent.qrData,
        checkedIn: registrationData.userEvent.checkedIn,
        checkedInAt: registrationData.userEvent.checkedInAt,
        registeredAt: registrationData.userEvent.createdAt,
        status: registrationData.userEvent.status,
      });
    }
    setLoading(false);
  } catch (e) {
    console.log(e);
    setLoading(false);
  }
};

const verify = async (response, navigate, eventId) => {
  const verRes = await fetchWithAuth("/payment/verify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(response),
  });
  if (!verRes.ok) {
    alert("Error in transaction");
    return;
  }
  navigate(0);
};

const loadScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const registerForEvent = async (eventId, navigate, eventdata) => {
  try {
    if (eventdata.price === 0) {
      const res = await fetchWithAuth("/userevent/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          eventId,
          role: "Participant",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.message);
        return;
      }
      navigate(0);
    } else {
      const loaded = await loadScript();
      if (!loaded) {
        alert("Error with Payment Service");
        return;
      }
      const payRes = await fetchWithAuth("/payment/createpayment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount: eventdata.price }),
      });
      if (!payRes.ok) {
        alert("Payment Failure");
        return;
      }

      const order = await payRes.json();
      const options = {
        key: import.meta.env.VITE_RAZOR_PAY_KEY,
        amount: order.amount,
        currency: "INR",
        name: eventdata.title + " Event",
        description: "Booking for the Event " + eventdata.title,
        order_id: order.id,
        handler: (response) => verify(response, navigate, eventId),
        prefill: {
          name: localStorage.name,
          email: "someone@mail.com",
          contact: "9999999998",
        },
        theme: {
          color: "#7c3aed",
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    }
  } catch (e) {
    console.log(e);
  }
};

const BookingPage = () => {
  const params = useParams();
  const navigate = useNavigate();
  const id = params.id;
  const user = localStorage.name;

  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    getData(id, setData, setRegistered, setLoading);
  }, [id]);

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-zinc-50">
        <Oval
          width="100"
          height="100"
          color="violet"
          secondaryColor="pink"
          visible={true}
        />
      </div>
    );
  }

  /* =====================================================
     NOT REGISTERED - BOOKING CONFIRMATION
  ===================================================== */
  if (!registered)
    return (
      <div className="w-full min-h-[calc(100vh-4rem)] flex items-center justify-center bg-zinc-50/50 p-4 sm:p-6">
        <div className="flex flex-col w-full max-w-3xl bg-white rounded-3xl border border-zinc-200/80 shadow-lg p-6 sm:p-8 space-y-6">
          {/* HEADER */}
          <div className="border-b border-zinc-100 pb-4 text-center">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
              {data.title}
            </h1>
            <p className="text-sm font-semibold text-violet-600 mt-1 uppercase tracking-wider">
              Confirm Event Booking
            </p>
          </div>

          {/* 3 VALUES IN A ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* ITEM 1: DATE & TIME */}
            <div className="flex items-center gap-3 p-4 rounded-2xl border border-zinc-200/70 bg-zinc-50/60">
              <div className="p-2.5 rounded-xl bg-violet-100 text-violet-700 shrink-0">
                <Calendar className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-zinc-500 uppercase">Date & Time</p>
                <p className="text-sm font-bold text-zinc-800 truncate">
                  {data.date} {data.time ? `• ${data.time}` : ""}
                </p>
              </div>
            </div>

            {/* ITEM 2: LOCATION */}
            <div className="flex items-center gap-3 p-4 rounded-2xl border border-zinc-200/70 bg-zinc-50/60">
              <div className="p-2.5 rounded-xl bg-violet-100 text-violet-700 shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-zinc-500 uppercase">Location</p>
                <p className="text-sm font-bold text-zinc-800 truncate">
                  {data.city}, {data.state}
                </p>
              </div>
            </div>

            {/* ITEM 3: CATEGORY & SLOTS */}
            <div className="flex items-center gap-3 p-4 rounded-2xl border border-zinc-200/70 bg-zinc-50/60">
              <div className="p-2.5 rounded-xl bg-violet-100 text-violet-700 shrink-0">
                <Grid3x2 className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-zinc-500 uppercase">Category</p>
                <p className="text-sm font-bold text-zinc-800 truncate">
                  {data.category || "General"}
                </p>
              </div>
            </div>
          </div>

          {/* ACTION ROW */}
          <div className="pt-4 border-t border-zinc-100 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase text-zinc-400">Total Price</p>
              <p className="text-2xl font-extrabold text-zinc-900 flex items-center">
                <IndianRupee className="h-5 w-5 text-violet-600" />
                {data.price === 0 ? "Free" : data.price}
              </p>
            </div>

            <button
              className="px-8 py-3.5 bg-violet-600 hover:bg-violet-700 text-white font-bold text-base rounded-2xl shadow-md transition-all cursor-pointer"
              onClick={() => registerForEvent(id, navigate, data)}
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    );

  /* =====================================================
     REGISTERED - BOOKING SUCCESS
  ===================================================== */
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex items-center justify-center bg-zinc-50/50 p-4 sm:p-6">
      <div className="flex flex-col w-full max-w-3xl bg-white rounded-3xl border border-zinc-200/80 shadow-lg p-6 sm:p-8 space-y-6">
        {/* HEADER */}
        <div className="border-b border-zinc-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-3xl font-extrabold text-zinc-900">{data.title}</h1>
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mt-1">
              ✓ Registration Successful
            </p>
          </div>

          <span className="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-bold uppercase bg-emerald-100 text-emerald-700">
            {data.checkedIn ? "Checked In" : data.status || "Confirmed"}
          </span>
        </div>

        {/* 3 VALUES IN A ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl border border-zinc-200/70 bg-zinc-50/60">
            <p className="text-xs font-medium text-zinc-400 uppercase">Attendee</p>
            <p className="text-sm font-bold text-zinc-800 truncate mt-1">{user}</p>
          </div>

          <div className="p-4 rounded-2xl border border-zinc-200/70 bg-zinc-50/60">
            <p className="text-xs font-medium text-zinc-400 uppercase">Date & Time</p>
            <p className="text-sm font-bold text-zinc-800 truncate mt-1">
              {data.date} {data.time ? `• ${data.time}` : ""}
            </p>
          </div>

          <div className="p-4 rounded-2xl border border-zinc-200/70 bg-zinc-50/60">
            <p className="text-xs font-medium text-zinc-400 uppercase">Location</p>
            <p className="text-sm font-bold text-zinc-800 truncate mt-1">
              {data.city}, {data.state}
            </p>
          </div>
        </div>

        {/* REGISTRATION ID & PASS BUTTON */}
        <div className="p-5 rounded-2xl border border-zinc-200 bg-zinc-50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <TicketCheck className="h-6 w-6 text-emerald-600 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-zinc-400 uppercase">Registration ID</p>
              <p className="text-sm font-mono font-bold text-zinc-800 break-all">
                {data.registrationId}
              </p>
            </div>
          </div>

          <button
            className="w-full sm:w-auto px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm rounded-xl shadow-sm transition cursor-pointer shrink-0"
            onClick={() => navigate(`/qr/${data.registrationId}`)}
          >
            View QR Pass
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
