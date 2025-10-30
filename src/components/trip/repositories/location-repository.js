const { AppDataSource } = require("../../../config/database");
const { GeneralLocation } = require("../entities/general-location");

class LocationRepository {
  _repository = AppDataSource.getRepository(GeneralLocation);

  async findAll() {
    const locations = await this._repository.find();
    return locations;
  }
}

module.exports = new LocationRepository();
