import express from "express";
import Event2 from "../Models/Event2.js";
import User from "../Models/User.js";
import UserInfo from "../Models/UserInfo.js";
import UserEvent from "../Models/UserEvent.js";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = express.Router();

// EXPLICIT MODEL CONFIGURATION
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-1.5-flash";
const apiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "").trim();

let genAI = null;
if (apiKey && apiKey !== "your_gemini_api_key_here") {
  genAI = new GoogleGenerativeAI(apiKey);
  console.log(`🤖 Gemini AI Chatbot initialized with model: "${GEMINI_MODEL}"`);
} else {
  console.warn("⚠️ GEMINI_API_KEY is not set or invalid in Backend/.env. Set GEMINI_API_KEY=AIzaSy... to activate Gemini AI generation.");
}

router.post("/query", async (req, res) => {
  try {
    const { question, eventId, userId, userName } = req.body;

    if (!question || question.trim() === "") {
      return res.status(400).json({ success: false, message: "Question is required" });
    }

    const todayStr = new Date().toISOString().slice(0, 10);
    let contextText = "";
    let eventTitle = "";
    let userContextText = "";

    // 1. USER PROFILE CONTEXT RETRIEVAL (RAG)
    let targetUser = null;
    let targetUserInfo = null;

    if (userId) {
      targetUser = await User.findById(userId).catch(() => null);
    } else if (userName) {
      targetUser = await User.findOne({ username: userName }).catch(() => null);
    }

    if (targetUser) {
      targetUserInfo = await UserInfo.findOne({ user: targetUser._id });
      const userRegistrations = await UserEvent.find({ user: targetUser._id })
        .populate("event", "title date city category")
        .limit(5);

      const registeredEventsStr = userRegistrations
        .map((re) => `- ${re.event?.title || "Event"} (Role: ${re.role}, Status: ${re.status || "Confirmed"})`)
        .join("\n");

      let targetEventReg = null;
      if (eventId) {
        targetEventReg = await UserEvent.findOne({ user: targetUser._id, event: eventId });
      }

      userContextText = `
        [LOGGED-IN USER PROFILE]
        Username: ${targetUser.username}
        Email: ${targetUser.email}
        Bio: ${targetUserInfo?.bio || "N/A"}
        Skills: ${targetUserInfo?.skills && targetUserInfo.skills.length > 0 ? targetUserInfo.skills.join(", ") : "General Enthusiast"}
        Stats: ${targetUserInfo?.stats?.participated || 0} Participated, ${targetUserInfo?.stats?.volunteered || 0} Volunteered, ${targetUserInfo?.stats?.organized || 0} Organized
        Target Event Registration Status: ${targetEventReg
          ? `ALREADY REGISTERED as ${targetEventReg.role} (Checked In: ${targetEventReg.checkedIn ? "Yes" : "No"})`
          : "NOT REGISTERED YET"
        }
        User's Recent Registered Events:
        ${registeredEventsStr || "No registered events yet"}
      `;
    } else {
      userContextText = `[USER PROFILE]: Guest / Anonymous User (Not logged in)`;
    }

    // 2. EVENT DETAILS RETRIEVAL (RAG)
    if (eventId) {
      const event = await Event2.findById(eventId).catch(() => null);
      if (event) {
        eventTitle = event.title;
        const availableTickets = (event.totaltickets || 0) - (event.tickets || 0);
        const termsStr = Array.isArray(event.termsandconditions)
          ? event.termsandconditions.join("; ")
          : event.termsandconditions || "Standard event guidelines apply.";

        contextText = `
          [TARGET EVENT DETAILS]
          Title: ${event.title}
          Category: ${event.category || "General"}
          Date: ${event.date}
          Time: ${event.time || "Not specified"}
          Duration: ${event.duration || "Standard"}
          Location: ${event.city}, ${event.state}
          Event Type: ${event.eventType || "Paid"}
          Price: ₹${event.price || 0}
          Remaining Tickets/Slots: ${availableTickets > 0 ? availableTickets : "Sold Out"}
          Volunteering Allowed: ${event.volunteering ? "Yes" : "No"}
          Volunteers Needed: ${event.volunteersNeeded || 0}
          Volunteers Applied: ${event.volunteersApplies || 0}
          Description: ${event.description || "N/A"}
          Terms & Guidelines: ${termsStr}
        `;
      }
    }

    if (!contextText) {
      const upcomingEvents = await Event2.find({ date: { $gte: todayStr } })
        .limit(6)
        .select("title category date city state price eventType totaltickets tickets volunteering");

      contextText = `
        [PLATFORM OVERVIEW & UPCOMING EVENTS]
        Total Upcoming Events Available: ${upcomingEvents.length}
        Events List:
        ${upcomingEvents
          .map((e) => {
            const left = (e.totaltickets || 0) - (e.tickets || 0);
            return `- "${e.title}" (${e.category}) in ${e.city}, ${e.state} on ${e.date} | Price: ₹${e.price} | Left: ${left > 0 ? left : "Sold Out"}`;
          })
          .join("\n")}
      `;
    }

    // 3. PROMPT CONSTRUCTION WITH EXPLICIT MODEL CONTEXT
    const systemPrompt = `
      You are EventBot, the smart AI concierge for EventFind.
      Use the following context to answer the user's question accurately, politely, and concisely.
      Address the user personally if their profile is available.
      Format your response with clean markdown bullet points or bold text where appropriate.

      ${userContextText}

      ${contextText}

      [USER QUESTION]: ${question}
    `;

    // 4. GENERATE ANSWER VIA GEMINI API OR FALLBACK
    let answerText = "";
    let isAIResponse = false;

    if (genAI) {
      try {
        // Explicitly using specified model (gemini-1.5-flash / gemini-2.0-flash / gemini-2.5-flash)
        const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });
        const result = await model.generateContent(systemPrompt);
        const response = await result.response;
        answerText = response.text();
        isAIResponse = true;
      } catch (geminiErr) {
        console.error(`❌ Gemini API Error (${GEMINI_MODEL}):`, geminiErr.message);

        // Try alternative model fallback if 1.5-flash fails
        try {
          console.log("Retrying with model: gemini-1.5-pro...");
          const modelPro = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
          const resultPro = await modelPro.generateContent(systemPrompt);
          const responsePro = await resultPro.response;
          answerText = responsePro.text();
          isAIResponse = true;
        } catch (retryErr) {
          console.error("❌ Gemini Retry Error:", retryErr.message);
          answerText = generateSmartFallback(question, contextText, userContextText, eventTitle);
        }
      }
    } else {
      answerText = generateSmartFallback(question, contextText, userContextText, eventTitle);
    }

    return res.json({
      success: true,
      modelUsed: isAIResponse ? GEMINI_MODEL : "SmartRAGFallback",
      answer: answerText,
    });
  } catch (error) {
    console.error("Chatbot Route Exception:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to generate answer",
      error: error.message,
    });
  }
});

// Fallback engine when API key is missing or invalid
function generateSmartFallback(question, contextText, userContextText, eventTitle) {
  const q = question.toLowerCase();
  const userNameMatch = userContextText.match(/Username: ([^\n]+)/);
  const userName = userNameMatch ? userNameMatch[1].trim() : "";
  const isRegistered = userContextText.includes("ALREADY REGISTERED");

  if (q.includes("registered") || q.includes("my ticket") || q.includes("joined") || q.includes("my status")) {
    if (isRegistered) {
      return `Hi **${userName || "there"}**! You are **already registered** for ${eventTitle || "this event"}. You can view your ticket and QR pass under your account history or on the event page.`;
    } else if (userContextText.includes("Recent Registered Events")) {
      const regList = userContextText.split("Recent Registered Events:")[1]?.trim();
      return `Hi **${userName || "there"}**! Here are your recent registrations:\n${regList || "No active registrations found."}`;
    }
    return `Hi! You are currently browsing as a guest or haven't registered for ${eventTitle || "this event"} yet. Log in to check your personalized status.`;
  }

  if (q.includes("volunteer") || q.includes("apply")) {
    if (contextText.includes("Volunteering Allowed: Yes")) {
      return `Hi ${userName ? `**${userName}**` : ""}, volunteering is **enabled** for ${eventTitle || "this event"}. You can apply directly on the event details page.`;
    }
    return `Volunteering details for ${eventTitle || "upcoming events"} can be checked under the Volunteer tab on the event page.`;
  }

  if (q.includes("price") || q.includes("cost") || q.includes("ticket") || q.includes("free")) {
    if (contextText.includes("Price: ₹0")) {
      return `This event is **Free** to attend! Make sure to register to reserve your slot.`;
    }
    return `Event tickets and pricing details are listed in the summary. Click "Confirm Booking" to complete registration.`;
  }

  return `Hi ${userName ? `**${userName}**` : "there"}! Here is what I found regarding **${eventTitle || "EventFind"}**:\n\n${contextText
    .split("\n")
    .filter((l) => l.trim().startsWith("-") || l.includes("Title:") || l.includes("Category:"))
    .slice(0, 5)
    .join("\n")}\n\nFeel free to ask any specific questions!`;
}

export default router;
