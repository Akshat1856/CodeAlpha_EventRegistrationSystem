const Event = require("../models/Event");
const Registration = require("../models/Registration");

// Register user for an event
const registerForEvent = async (req, res) => {
  try {
    const { userName, userEmail, eventId } = req.body;

    if (!userName || !userEmail || !eventId) {
      return res.status(400).json({
        success: false,
        message: "userName, userEmail, and eventId are required",
      });
    }

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    if (event.registeredCount >= event.capacity) {
      return res.status(400).json({
        success: false,
        message: "Event is full. No seats available",
      });
    }

    const existingRegistration = await Registration.findOne({
      userEmail: userEmail.toLowerCase(),
      event: eventId,
      status: "registered",
    });

    if (existingRegistration) {
      return res.status(400).json({
        success: false,
        message: "User already registered for this event",
      });
    }

    const registration = await Registration.create({
      userName,
      userEmail,
      event: eventId,
      status: "registered",
    });

    event.registeredCount += 1;
    await event.save();

    res.status(201).json({
      success: true,
      message: "Registration successful",
      data: registration,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Duplicate registration is not allowed",
      });
    }

    res.status(500).json({
      success: false,
      message: "Registration failed",
      error: error.message,
    });
  }
};

// View all registrations by user email
const getUserRegistrations = async (req, res) => {
  try {
    const { email } = req.params;

    const registrations = await Registration.find({
      userEmail: email.toLowerCase(),
    }).populate("event");

    res.status(200).json({
      success: true,
      count: registrations.length,
      data: registrations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch registrations",
      error: error.message,
    });
  }
};

// Cancel registration
const cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    if (registration.status === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "Registration already cancelled",
      });
    }

    registration.status = "cancelled";
    await registration.save();

    const event = await Event.findById(registration.event);
    if (event && event.registeredCount > 0) {
      event.registeredCount -= 1;
      await event.save();
    }

    res.status(200).json({
      success: true,
      message: "Registration cancelled successfully",
      data: registration,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to cancel registration",
      error: error.message,
    });
  }
};

module.exports = {
  registerForEvent,
  getUserRegistrations,
  cancelRegistration,
};
