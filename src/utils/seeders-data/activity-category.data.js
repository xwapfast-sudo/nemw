const { v4 } = require("uuid");

const activityCategory = [
  {
    id: v4(),
    name: "Tourism",
  },
  {
    id: v4(),
    name: "Shopping",
  },
  {
    id: v4(),
    name: "Nightlife",
  },
  {
    id: v4(),
    name: "Food & Culinary",
  },
];

module.exports = { activityCategory };
