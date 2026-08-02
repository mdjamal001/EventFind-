import express from "express";
import Event2 from "../Models/Event2.js";
import authMiddleware from "../middleware/auth.js";

import multer from "multer";
import fs from "fs";

import cloudinary from "../config/cloudinary.js";

const router = express.Router();

/* =========================================================
   MULTER STORAGE
========================================================= */

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

/* =========================================================
   CREATE EVENT
========================================================= */

router.post("/", authMiddleware, upload.single("coverImage"), async (req, res) => {
  try {
    /* ---------------- VALIDATE IMAGE ---------------- */

    if (!req.file) {
      return res.status(400).json({
        msg: "Cover image is required",
      });
    }

    /* ---------------- UPLOAD TO CLOUDINARY ---------------- */

    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "student_applications",
      resource_type: "image",
    });

    /* ---------------- DELETE LOCAL FILE ---------------- */

    fs.unlinkSync(req.file.path);

    const coverImagePath = result.secure_url;

    const coverImagepublicId = result.public_id;

    /* ---------------- GET BODY DATA ---------------- */

    const {
      title,
      category,
      language,
      state,
      city,
      date,
      time,
      duration,
      eventType,
      price,
      totaltickets,
      volunteersEnabled,
      volunteersRequiredCount,

      description,
      termsandconditions,
      user_id,
    } = req.body;

    /* ---------------- CREATE EVENT ---------------- */
    const newEvent = new Event2({
      title,

      category,

      language,

      state,

      city,

      date,

      time,

      duration,

      eventType,
      price: eventType === "free" ? 0 : Number(price),

      totaltickets,

      description,

      termsandconditions: JSON.parse(termsandconditions),

      coverImagePath,

      coverImagepublicId,

      user_id: req.userId || user_id,

      volunteers: {
        enabled: volunteersEnabled === "true",

        requiredCount: Number(volunteersRequiredCount) || 0,

        acceptedCount: 0,
      },
    });

    const savedEvent = await newEvent.save();

    /* ---------------- RESPONSE ---------------- */

    res.status(201).json({
      msg: "Event created successfully",

      event: savedEvent,
    });
  } catch (e) {
    console.log(e);

    res.status(500).json({
      msg: "error occurred",

      error: e.message,
    });
  }
});

/* =========================================================
   EDIT / UPDATE EVENT
========================================================= */
router.put("/:id", authMiddleware, upload.single("coverImage"), async (req, res) => {
  try {
    const { id } = req.params;
    const existingEvent = await Event2.findById(id);

    if (!existingEvent) {
      return res.status(404).json({ msg: "Event not found" });
    }

    if (existingEvent.user_id.toString() !== req.userId.toString()) {
      return res.status(403).json({ msg: "Unauthorized to edit this event" });
    }

    let coverImagePath = existingEvent.coverImagePath;
    let coverImagepublicId = existingEvent.coverImagepublicId;

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "student_applications",
        resource_type: "image",
      });
      fs.unlinkSync(req.file.path);
      coverImagePath = result.secure_url;
      coverImagepublicId = result.public_id;
    }

    const {
      title,
      category,
      language,
      state,
      city,
      date,
      time,
      duration,
      eventType,
      price,
      totaltickets,
      volunteersEnabled,
      volunteersRequiredCount,
      description,
      termsandconditions,
    } = req.body;

    if (title) existingEvent.title = title;
    if (category) existingEvent.category = category;
    if (language) existingEvent.language = language;
    if (state) existingEvent.state = state;
    if (city) existingEvent.city = city;
    if (date) existingEvent.date = date;
    if (time) existingEvent.time = time;
    if (duration) existingEvent.duration = duration;
    if (eventType) {
      existingEvent.eventType = eventType;
      existingEvent.price = eventType === "free" ? 0 : Number(price ?? existingEvent.price);
    } else if (price !== undefined) {
      existingEvent.price = Number(price);
    }

    if (totaltickets !== undefined) existingEvent.totaltickets = Number(totaltickets);
    if (description) existingEvent.description = description;

    if (termsandconditions) {
      try {
        existingEvent.termsandconditions = typeof termsandconditions === "string" 
          ? JSON.parse(termsandconditions) 
          : termsandconditions;
      } catch (e) {
        existingEvent.termsandconditions = Array.isArray(termsandconditions) ? termsandconditions : [termsandconditions];
      }
    }

    if (volunteersEnabled !== undefined) {
      existingEvent.volunteers = {
        enabled: volunteersEnabled === "true" || volunteersEnabled === true,
        requiredCount: Number(volunteersRequiredCount) || existingEvent.volunteers?.requiredCount || 0,
        acceptedCount: existingEvent.volunteers?.acceptedCount || 0,
      };
    }

    existingEvent.coverImagePath = coverImagePath;
    existingEvent.coverImagepublicId = coverImagepublicId;

    const updatedEvent = await existingEvent.save();

    res.status(200).json({
      msg: "Event updated successfully",
      event: updatedEvent,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      msg: "Error updating event",
      error: e.message,
    });
  }
});

export default router;