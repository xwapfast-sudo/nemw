const { EntitySchema } = require("typeorm");

const TripLocation = new EntitySchema({
  name: "TripLocation",
  tableName: "trips_locations",
  columns: {
    id: { type: "uuid", primary: true, generated: "uuid" },
    name: { type: "varchar", length: 100, nullable: false },
    location_picture: { type: "varchar", length: 255, nullable: true },
    description: { type: "varchar", length: 255, nullable: true },
    temperature: { type: "float", nullable: true },
    latitude: { type: "float", nullable: true },
    longitude: { type: "float", nullable: true },
    timezone: { type: "varchar", length: 50, nullable: true },
    created_at: { type: "timestamp", createDate: true },
    updated_at: { type: "timestamp", updateDate: true },
  },
  relations: {
    general_location: {
      type: "many-to-one",
      target: "GeneralLocation",
      joinColumn: { name: "general_location_id" },
      onDelete: "SET NULL",
      nullable: true,
    },
    trips: {
      type: "one-to-many",
      target: "Trip",
      inverseSide: "location",
    },
    activities: {
      type: "one-to-many",
      target: "TripActivity",
      inverseSide: "location",
    },
  },
});

module.exports = { TripLocation };
