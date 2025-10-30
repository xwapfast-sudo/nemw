const joi = require("joi");
const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/;

module.exports = {
  createTripSchema: () => {
    return joi.object({
      trip_name: joi.string().max(100).optional().allow("").messages({
        "string.max": "Trip name cannot exceed 100 characters",
      }),
      trip_destination: joi.string().max(100).optional().allow("").messages({
        "string.max": "Trip destination cannot exceed 100 characters",
      }),
      trip_start_date: joi.date().optional().messages({
        "date.base": "Invalid start date format",
      }),
      trip_end_date: joi
        .date()
        .min(joi.ref("trip_start_date"))
        .optional()
        .messages({
          "date.base": "Invalid end date format",
          "date.min": "End date must be after start date",
        }),
      trip_amount: joi.number().min(0).optional().messages({
        "number.min": "Trip amount cannot be negative",
      }),
      trip_currency: joi.string().max(10).optional().messages({
        "string.max": "Currency code cannot exceed 10 characters",
      }),
      travel_style_id: joi.string().uuid().optional().messages({
        "string.guid": "Invalid travel style ID",
      }),
      location_id: joi.string().uuid().optional().messages({
        "string.guid": "Invalid location ID",
      }),
      trip_frequency_id: joi.string().uuid().optional().messages({
        "string.guid": "Invalid trip frequency ID",
      }),
      traveller_type_id: joi.string().uuid().optional().messages({
        "string.guid": "Invalid traveller type ID",
      }),
      trip_status_id: joi.string().uuid().optional().messages({
        "string.guid": "Invalid trip status ID",
      }),
      trip_transportation_mode_id: joi.string().uuid().optional().messages({
        "string.guid": "Invalid transportation mode ID",
      }),
      accommodation_preference_id: joi.string().uuid().optional().messages({
        "string.guid": "Invalid accommodation preference ID",
      }),
    });
  },

  updateTripSchema: () => {
    return joi.object({
      trip_name: joi.string().max(100).optional().allow("").messages({
        "string.max": "Trip name cannot exceed 100 characters",
      }),
      trip_destination: joi.string().max(100).optional().allow("").messages({
        "string.max": "Trip destination cannot exceed 100 characters",
      }),
      trip_start_date: joi.date().optional().messages({
        "date.base": "Invalid start date format",
      }),
      trip_end_date: joi.date().optional().messages({
        "date.base": "Invalid end date format",
      }),
      trip_amount: joi.number().min(0).optional().messages({
        "number.min": "Trip amount cannot be negative",
      }),
      trip_currency: joi.string().max(10).optional().messages({
        "string.max": "Currency code cannot exceed 10 characters",
      }),
      trip_review_text: joi.string().max(255).optional().allow("").messages({
        "string.max": "Review text cannot exceed 255 characters",
      }),
      trip_review_star_number: joi
        .number()
        .integer()
        .min(1)
        .max(5)
        .optional()
        .messages({
          "number.min": "Rating must be between 1 and 5",
          "number.max": "Rating must be between 1 and 5",
        }),
      travel_style_id: joi.string().uuid().optional().messages({
        "string.guid": "Invalid travel style ID",
      }),
      location_id: joi.string().uuid().optional().messages({
        "string.guid": "Invalid location ID",
      }),
      trip_frequency_id: joi.string().uuid().optional().messages({
        "string.guid": "Invalid trip frequency ID",
      }),
      traveller_type_id: joi.string().uuid().optional().messages({
        "string.guid": "Invalid traveller type ID",
      }),
      trip_status_id: joi.string().uuid().optional().messages({
        "string.guid": "Invalid trip status ID",
      }),
      trip_transportation_mode_id: joi.string().uuid().optional().messages({
        "string.guid": "Invalid transportation mode ID",
      }),
      accommodation_preference_id: joi.string().uuid().optional().messages({
        "string.guid": "Invalid accommodation preference ID",
      }),
    });
  },

  tripIdSchema: () => {
    return joi.object({
      trip_id: joi.string().uuid().required().messages({
        "string.guid": "Invalid trip ID format",
        "any.required": "Trip ID is required",
      }),
    });
  },

  tripActivitySchema: () => {
    return joi
      .object({
        trip_id: joi.string().uuid().required(),
        category_id: joi.string().uuid().required(),
        location_id: joi.string().uuid().required(),
        type: joi.string().valid("custom", "market_place").required(),
        time_zone: joi.string().required(),
        amount: joi.number(),
        currency: joi.string().max(3),
        all_day: joi.boolean(),
        title: joi.string(),
        note: joi.string(),
        date: joi
          .string()
          .pattern(/^\d{4}-\d{2}-\d{2}$/)
          .message("date must be in YYYY-MM-DD format (e.g., 2025-10-28)")
          .required(),
        start_time: joi
          .string()
          .pattern(timeRegex)
          .message(
            "start_time must be a valid 24-hour time in HH:mm or HH:mm:ss format"
          )
          .when("all_day", {
            is: true,
            then: joi.optional().allow(null, ""), // skip validation
            otherwise: joi.required(),
          }),

        end_time: joi
          .string()
          .pattern(timeRegex)
          .message(
            "end_time must be a valid 24-hour time in HH:mm or HH:mm:ss format"
          )
          .when("all_day", {
            is: true,
            then: joi.optional().allow(null, ""), // skip validation
            otherwise: joi.required(),
          }),
        notification_periods_seconds: joi.number().required(),
      })
      .custom((value, helpers) => {
        const { all_day, start_time, end_time } = value;

        // Skip comparison for all-day activities
        if (all_day) return value;

        // Ensure both times exist before comparing
        if (!start_time || !end_time) return value;

        const toSeconds = (time) => {
          const [h, m, s = 0] = time.split(":").map(Number);
          return h * 3600 + m * 60 + s;
        };

        const start = toSeconds(start_time);
        const end = toSeconds(end_time);

        if (start >= end) {
          return helpers.error("any.invalid", {
            message:
              "start_time must be earlier than end_time within the same day",
          });
        }

        return value;
      }, "same-day time comparison");
  },

  userIdSchema: () => {
    return joi.object({
      user_id: joi.string().uuid().required().messages({
        "string.guid": "Invalid user ID format",
        "any.required": "User ID is required",
      }),
    });
  },

  locationIdSchema: () => {
    return joi.object({
      location_id: joi.string().uuid().required().messages({
        "string.guid": "Invalid location ID format",
        "any.required": "Location ID is required",
      }),
    });
  },
};
