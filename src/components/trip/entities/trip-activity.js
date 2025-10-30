const { EntitySchema } = require("typeorm");

const TripActivity = new EntitySchema({
  name: "TripActivity",
  tableName: "trip_activities",
  columns: {
    id: { type: "uuid", primary: true, generated: "uuid" },

    // For day-based planning (e.g., Day 1, Day 2)
    day_number: { type: "int", nullable: true },
    type: { type: "varchar", nullable: true },
    date: {
      type: "date",
      nullable: true,
      comment: "Specific date for this itinerary day (if scheduled)",
    },
    // For scheduled activities
    start_time: { type: "time", nullable: true },
    end_time: { type: "time", nullable: true },
    time_zone: {
      type: "varchar",
      nullable: true,
      comment: "User location at the time of building an itinerary",
    },
    amount: {
      type: "decimal",
      precision: 10,
      scale: 2,
      nullable: true,
      comment: "Price of the activity if sourced from the marketplace",
    },
    currency: {
      type: "varchar",
      length: 5,
      nullable: true,
      comment: "Currency code (e.g., USD, NGN) for the marketplace activity",
    },

    all_day: { type: "boolean", nullable: true },
    date: {
      type: "date",
      nullable: true,
      comment: "Specific date for this itinerary day (if scheduled)",
    },

    title: { type: "varchar", length: 100, nullable: false },
    note: { type: "varchar", length: 255, nullable: true },
    duration_minutes: {
      type: "int",
      nullable: true,
      comment:
        "Duration of activity in minutes, derived from start_time and end_time",
    },
    notification_trigger_at: {
  type: "varchar", // or timestamp with timezone if supported
  nullable: true,
  comment: "ISO datetime string with timezone offset for sending notifications",
},


    // Optional notification period in minutes
    notification_period_seconds: { type: "int", nullable: true },

    created_at: { type: "timestamp", createDate: true },
    updated_at: { type: "timestamp", updateDate: true },
  },

  relations: {
    trip: {
      target: "Trip",
      type: "many-to-one",
      joinColumn: { name: "trip_id" },
      onDelete: "CASCADE",
    },

    category: {
      target: "ActivityCategory",
      type: "many-to-one",
      joinColumn: { name: "category_id" },
      onDelete: "SET NULL",
    },

    location: {
      target: "TripLocation",
      type: "many-to-one",
      joinColumn: { name: "location_id" },
      onDelete: "SET NULL",
      inverseSide: "activities",
    },
  },
});

module.exports = { TripActivity };
