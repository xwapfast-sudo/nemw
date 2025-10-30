const { AppDataSource } = require("../../../config/database");
const { TripActivity } = require("../entities/trip-activity");
class TripActivityRepository {
  _repository = AppDataSource.getRepository(TripActivity);
  async findAll() {
    const response = await this._repository.find({});
    return response;
  }
  async findById(id) {
    const response = await this._repository.findOneBy({ id });
    return response;
  }

  async create(id) {
    const response = await this._repository.findOneBy({ id });
    return response;
  }
 
}

module.exports = new TripActivityRepository();
