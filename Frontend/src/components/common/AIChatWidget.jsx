import { useState, useRef, useEffect } from "react";
import { Bot, Send, X, Sparkles, RefreshCw, MessageSquare } from "lucide-react";
import { useLocation, useParams } from "react-router-dom";

const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hi! I'm **EventBot**, your AI concierge for EventFind. Ask me about event schedules, ticket prices, volunteer guidelines, or upcoming events!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const location = useLocation();
  const params = useParams();

  // Detect eventId if user is currently viewing an Event details page
  const isEventPage = location.pathname.includes("/event/");
  const eventId = isEventPage ? params.id || location.pathname.split("/").pop() : null;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (customQuery) => {
    const queryText = customQuery || input;
    if (!queryText || queryText.trim() === "" || loading) return;

    const userMsg = { sender: "user", text: queryText };
    setMessages((prev) => [...prev, userMsg]);
    if (!customQuery) setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chatbot/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: queryText,
          eventId,
          userId: localStorage.id,
          userName: localStorage.name,
        }),
      });
      const data = await res.json();


      if (data.success) {
        setMessages((prev) => [...prev, { sender: "bot", text: data.answer }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "I couldn't process your request right now. Please try again." },
        ]);
      }
    } catch (error) {
      console.error("Chatbot error:", error);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Network error. Please make sure the server is running." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const user = localStorage.name;

  const suggestions = isEventPage
    ? ["Am I registered for this event?", "Is volunteering available?", "What is the ticket price?", "Where is the event located?"]
    : user
    ? ["Have I registered for events?", "Recommend events for me", "How do I volunteer?", "Are there free events?"]
    : ["What events are upcoming?", "Are there free events?", "How do I volunteer?", "How does ticket booking work?"];


  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* FLOATING TRIGGER BUTTON */}
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white rounded-full shadow-2xl transition duration-300 transform hover:scale-105 cursor-pointer font-semibold text-sm"
          aria-label="Open AI Assistant"
        >
          <div className="relative">
            <Bot className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </div>
          <span>Ask AI Assistant</span>
        </button>
      ) : (
        /* CHATBOT DRAWER WINDOW */
        <div className="w-[88vw] sm:w-96 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 shadow-2xl flex flex-col h-[520px] max-h-[80vh] overflow-hidden animate-in zoom-in-95 duration-200">
          {/* HEADER */}
          <div className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white p-4 flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-white/20 backdrop-blur-md text-white">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm leading-none flex items-center gap-1.5">
                  EventBot AI <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                </h3>
                <p className="text-[11px] text-violet-100 mt-1 font-medium">
                  {isEventPage ? "Context: Current Event" : "Platform Concierge"}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-xl hover:bg-white/20 transition cursor-pointer text-violet-100 hover:text-white"
              aria-label="Close Assistant"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* MESSAGES BODY */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-zinc-50/70 dark:bg-zinc-900/50">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium leading-relaxed ${
                    m.sender === "user"
                      ? "bg-violet-600 text-white rounded-br-none shadow-xs"
                      : "bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-bl-none shadow-xs whitespace-pre-wrap"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-violet-600 font-semibold italic p-2 bg-violet-50 dark:bg-zinc-800/80 rounded-xl w-fit">
                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                EventBot is retrieving event details...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* SUGGESTION CHIPS */}
          <div className="px-3 py-2 bg-zinc-100/80 dark:bg-zinc-800/80 border-t border-zinc-200/60 dark:border-zinc-700/60 overflow-x-auto flex gap-1.5 no-scrollbar">
            {suggestions.map((chip, i) => (
              <button
                key={i}
                onClick={() => handleSend(chip)}
                disabled={loading}
                className="px-2.5 py-1 text-[11px] font-semibold bg-white dark:bg-zinc-700 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-zinc-600 rounded-full hover:bg-violet-50 whitespace-nowrap cursor-pointer transition shrink-0"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* INPUT BAR */}
          <div className="p-3 bg-white dark:bg-zinc-900 border-t border-zinc-200/80 dark:border-zinc-800 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your question..."
              disabled={loading}
              className="flex-1 px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-100 transition"
            />
            <button
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              className="p-2.5 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white rounded-xl shadow-xs transition cursor-pointer shrink-0"
              aria-label="Send Message"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIChatWidget;
