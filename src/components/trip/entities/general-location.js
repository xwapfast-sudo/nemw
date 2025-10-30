const { EntitySchema } = require('typeorm');

const GeneralLocation = new EntitySchema({
  name: 'GeneralLocation',
  tableName: 'general_locations',
  columns: {
    id: { type: 'uuid', primary: true, generated: 'uuid' },
    name: { type: 'varchar', length: 100, nullable: false, comment: 'City or region name, e.g., Tokyo, Japan' },
    country: { type: 'varchar', length: 100, nullable: false },
    latitude: { type: 'float', nullable: true },
    longitude: { type: 'float', nullable: true },
    timezone: { type: 'varchar', length: 50, nullable: true },
    created_at: { type: 'timestamp', createDate: true },
    updated_at: { type: 'timestamp', updateDate: true },
  },
  relations: {
    trips: {
      type: 'one-to-many',
      target: 'Trip',
      inverseSide: 'general_location',
    },
  },
});

module.exports = { GeneralLocation };
