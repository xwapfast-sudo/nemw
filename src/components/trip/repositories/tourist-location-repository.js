const { AppDataSource } = require("../../../config/database");
const { GeneralLocation } = require("../entities/general-location");
const { TripLocation } = require("../entities/tourist-location");

class TouristLocationRepository {
  _repository = AppDataSource.getRepository(TripLocation);

  async findAll(locationId) {
    const locations = await this._repository.find({
      where: {
        general_location: { id: locationId },
      },
    });
    return locations;
  }
}

module.exports = new TouristLocationRepository();
