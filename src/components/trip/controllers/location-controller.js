const LocationService = require("../services/location-service");
const response = require("../../../utils/controller-response");
const CustomResponse = require("../../../utils/custom-response");

class LocationController extends CustomResponse {
  constructor(statusCode, message, data) {
    super(statusCode, message, data);
  }

  static async getLocations(req, res) {
    try {
      const { statusCode, message, data } =
        await LocationService.getLocations();
      return response(res, statusCode, message, data);
    } catch (error) {
      console.error("location controller error:", error);
      return response(res, 500, "Something went wrong");
    }
  }

  static async getTouristLocations(req, res) {
    try {
      const { statusCode, message, data } = await LocationService.getTouristLocations(req.params.location_id);
      return response(res, statusCode, message, data);
    } catch (error) {
      console.error("location controller error:", error);
      return response(res, 500, "Something went wrong");
    }
  }
}

module.exports = LocationController;
