const { Router } = require("express");
const tripController = require("../controllers/trip-controller");
const { validate } = require("../../../middlewares/validate-request");
const { locationIdSchema } = require("../validators/trip-schema");
const {
  generalRateLimit,
} = require("../../../middlewares/security.middleware");
const LocationController = require("../controllers/location-controller");

const router = Router();

router.use(generalRateLimit);

router.get(
  "/:location_id/trips",
  validate(locationIdSchema(), "params"),
  tripController.getTripsByLocationId
);
router.get('/', LocationController.getLocations);
router.get('/:location_id/tourist-locations', validate(locationIdSchema(), "params"), LocationController.getTouristLocations);


module.exports = router;
