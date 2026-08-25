const Registration = require("../models/Registration");
const Event = require("../models/Event");

// Register for an event
const registerForEvent = async (req, res) => {
  try {
    const { userName, userEmail, event } = req.body;

    if (!userName || !userEmail || !event) {
      return res.status(400).json({
        success: false,
        message: "userName, userEmail and event are required",
      });
    }

    const eventDoc = await Event.findById(event);

    if (!eventDoc) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    const activeCount = await Registration.countDocuments({
      event,
      status: "registered",
    });

    if (activeCount >= eventDoc.capacity) {
      return res.status(400).json({
        success: false,
        message: "Event is fully booked",
      });
    }

    const registration = await Registration.create({
      userName,
      userEmail,
      event,
    });

    res.status(201).json({
      success: true,
      message: "Registered successfully",
      data: registration,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "You have already registered for this event",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to register for event",
      error: error.message,
    });
  }
};

// Get all registrations for a user by email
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

// Cancel a registration
const cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    registration.status = "cancelled";
    await registration.save();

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