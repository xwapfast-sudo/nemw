const { AppDataSource } = require("../../../config/database");
const { ActivityCategory } = require("../entities/activity-category");

class ActivityCategoryRepository {
  _repository = AppDataSource.getRepository(ActivityCategory);

  async findAll() {
    const response  = await this._repository.find({
    });
    return response;
  }

  async findById(categoryId) {
    const locations = await this._repository.findOne({
      where: { id: categoryId },
    });
    return locations;
  }
}

module.exports = new ActivityCategoryRepository();
