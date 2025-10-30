const locationRepository = require("../repositories/location-repository");
const CustomResponse = require("../../../utils/custom-response");
const touristLocationRepository = require("../repositories/tourist-location-repository");

class LocationService extends CustomResponse {
  constructor(statusCode, message, data) {
    super(statusCode, message, data);
  }
  static async getLocations() {
    try {
      const locations = await locationRepository.findAll();
      return this.response(200, "locations retrieved successfully", locations);
    } catch (error) {
      console.error("Get interests error:", error);
      return this.response(500, "Failed to retrieve locations");
    }
  }

  static async getTouristLocations(locationId){
     try {
      const locations = await touristLocationRepository.findAll(locationId);
      return this.response(200, "locations retrieved successfully", locations);
    } catch (error) {
      console.error("Get interests error:", error);
      return this.response(500, "Failed to retrieve locations");
    }

  }
}

module.exports = LocationService;
