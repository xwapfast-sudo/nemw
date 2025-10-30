const { v4 } = require("uuid");

const tripLocations = [
  // Tokyo, Japan
  {
    id: v4(),
    name: "Tokyo Tower",
    description:
      "Iconic communications and observation tower in Minato, Tokyo.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/9/9e/Tokyo_Tower_and_surroundings.jpg",
    latitude: 35.6586,
    longitude: 139.7454,
    timezone: "Asia/Tokyo",
    general_location: { id: "bb3bd70d-e14f-4901-a946-cbb461866ef1" },
  },
  {
    id: v4(),
    name: "Senso-ji Temple",
    description:
      "Historic Buddhist temple in Asakusa, Tokyo, famous for its Kaminarimon gate.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/a/a7/Sensoji_temple_Tokyo.jpg",
    latitude: 35.7148,
    longitude: 139.7967,
    timezone: "Asia/Tokyo",
    general_location: { id: "bb3bd70d-e14f-4901-a946-cbb461866ef1" },
  },
  {
    id: v4(),

    name: "Meiji Shrine",
    description:
      "Shinto shrine dedicated to Emperor Meiji and Empress Shoken, located in Shibuya, Tokyo.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/3/3d/Meiji_Shrine_Main_Hall.JPG",
    latitude: 35.6764,
    longitude: 139.6993,
    timezone: "Asia/Tokyo",
    general_location: { id: "bb3bd70d-e14f-4901-a946-cbb461866ef1" },
  },

  // Santorini, Greece
  {
    id: v4(),

    name: "Oia Village",
    description:
      "Picturesque village known for its whitewashed houses and stunning sunsets.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/e/e3/Santorini_Oia_sunset.jpg",
    latitude: 36.4616,
    longitude: 25.3757,
    timezone: "Europe/Athens",

    general_location: { id: "d78c1122-417c-49ce-b2f9-d87c1bdfcd14" },
  },
  {
    id: v4(),
    name: "Fira Town",
    description:
      "Capital of Santorini, famous for its vibrant nightlife, shops, and caldera views.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/f/fb/Fira_Santorini.jpg",
    latitude: 36.416,
    longitude: 25.4319,
    timezone: "Europe/Athens",
    general_location: { id: "d78c1122-417c-49ce-b2f9-d87c1bdfcd14" },
  },

  // Paris, France
  {
    id: v4(),
    name: "Eiffel Tower",
    description:
      "Iconic landmark of Paris, offering panoramic views of the city.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/a/a8/Tour_Eiffel_Wikimedia_Commons.jpg",
    latitude: 48.8584,
    longitude: 2.2945,
    timezone: "Europe/Paris",
    general_location: { id: "89e0e0a9-9aa6-45bc-83d2-f0291d5c0ed7" },
  },
  {
    id: v4(),
    name: "Louvre Museum",
    description:
      "World-famous art museum, home to the Mona Lisa and countless masterpieces.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/4/44/Louvre_Museum_Wikimedia_Commons.jpg",
    latitude: 48.8606,
    longitude: 2.3376,
    timezone: "Europe/Paris",
    general_location: { id: "89e0e0a9-9aa6-45bc-83d2-f0291d5c0ed7" },
  },
  {
    id: v4(),
    name: "Notre-Dame Cathedral",
    description: "Historic cathedral with stunning Gothic architecture.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/a/a6/Notre-Dame_de_Paris_Wikimedia_Commons.jpg",
    latitude: 48.853,
    longitude: 2.3499,
    timezone: "Europe/Paris",
    general_location: { id: "89e0e0a9-9aa6-45bc-83d2-f0291d5c0ed7" },
  },

  // New York City, USA
  {
    id: v4(),
    name: "Statue of Liberty",
    description:
      "Famous statue on Liberty Island, symbolizing freedom and democracy.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/a/a1/Statue_of_Liberty_7.jpg",
    latitude: 40.6892,
    longitude: -74.0445,
    timezone: "America/New_York",
    general_location: { id: "ee207eda-47ab-490b-bb66-36d13bfb924d" },
  },
  {
    id: v4(),
    name: "Central Park",
    description:
      "Large urban park offering nature, lakes, and recreational areas.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/e/e6/Central_Park_New_York_City.jpg",
    latitude: 40.7851,
    longitude: -73.9683,
    timezone: "America/New_York",
    general_location: { id: "ee207eda-47ab-490b-bb66-36d13bfb924d" },
  },
  {
    id: v4(),
    name: "Times Square",
    description:
      "Bustling commercial and entertainment hub famous for bright lights.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/1/1b/Times_Square_2013.jpg",
    latitude: 40.758,
    longitude: -73.9855,
    timezone: "America/New_York",
    general_location: { id: "ee207eda-47ab-490b-bb66-36d13bfb924d" },
  },

  // Rome, Italy
  {
    id: v4(),
    name: "Colosseum",
    description:
      "Ancient amphitheater known for gladiator contests and Roman history.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/d/d5/Colosseo_2020.jpg",
    latitude: 41.8902,
    longitude: 12.4922,
    timezone: "Europe/Rome",
    general_location: { id: "abc6118e-73b7-490e-994a-891469c3c7d2" },
  },
  {
    id: v4(),
    name: "Pantheon",
    description: "Ancient Roman temple, now a church, famous for its dome.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/4/46/Pantheon_in_Rome_Wikimedia_Commons.jpg",
    latitude: 41.8986,
    longitude: 12.4768,
    timezone: "Europe/Rome",
    general_location: { id: "abc6118e-73b7-490e-994a-891469c3c7d2" },
  },

  // Sydney, Australia
  {
    id: v4(),
    name: "Sydney Opera House",
    description:
      "Iconic performing arts center with unique architectural design.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/4/40/Sydney_Opera_House_Sails.jpg",
    latitude: -33.8568,
    longitude: 151.2153,
    timezone: "Australia/Sydney",
    general_location: { id: "67362c6b-2748-4d42-aa1e-878a460dd865" },
  },
  {
    id: v4(),
    name: "Harbour Bridge",
    description:
      "Famous bridge offering pedestrian walkways and panoramic views.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/b/b7/Sydney_Harbour_Bridge.jpg",
    latitude: -33.8523,
    longitude: 151.2108,
    timezone: "Australia/Sydney",
    general_location: { id: "67362c6b-2748-4d42-aa1e-878a460dd865" },
  },

  // London, United Kingdom
  {
    id: v4(),
    name: "Big Ben",
    description:
      "Iconic clock tower located at the north end of the Palace of Westminster.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/3/3b/Big_Ben_London_2013.jpg",
    latitude: 51.5007,
    longitude: -0.1246,
    timezone: "Europe/London",
    general_location: { id: "67362c6b-2748-4d42-aa1e-878a460dd865" },
  },
  {
    id: v4(),
    name: "London Eye",
    description: "Giant Ferris wheel on the South Bank of the River Thames.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/f/f4/London_Eye_Twilight.jpg",
    latitude: 51.5033,
    longitude: -0.1196,
    timezone: "Europe/London",
    general_location: { id: "67362c6b-2748-4d42-aa1e-878a460dd865" },
  },

  // Barcelona, Spain
  {
    id: v4(),
    name: "Sagrada Familia",
    description:
      "Famous basilica designed by Antoni Gaudí, still under construction.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/6/6e/Sagrada_Familia_Barcelona.jpg",
    latitude: 41.4036,
    longitude: 2.1744,
    timezone: "Europe/Madrid",
    general_location: { id: "e9b22ef9-987d-4935-88b9-280b3d62181e" },
  },
  {
    id: v4(),
    name: "Park Güell",
    description:
      "Public park with gardens and architectural elements by Gaudí.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/0/02/Park_Guell_Barcelona.jpg",
    latitude: 41.4145,
    longitude: 2.1527,
    timezone: "Europe/Madrid",
    general_location: { id: "e9b22ef9-987d-4935-88b9-280b3d62181e" },
  },

  // Istanbul, Turkey
  {
    id: v4(),
    name: "Hagia Sophia",
    description:
      "Historic mosque and museum, famous for its massive dome and architecture.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/7/7e/Hagia_Sophia_Museum.jpg",
    latitude: 41.0086,
    longitude: 28.9802,
    timezone: "Europe/Istanbul",
    general_location: { id: "35e70f67-d08a-440a-b50b-23273b742308" },
  },
  {
    id: v4(),
    name: "Blue Mosque",
    description: "Famous historic mosque known for its blue tiles and domes.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/d/d3/Sultan_Ahmed_Mosque_Istanbul.jpg",
    latitude: 41.0054,
    longitude: 28.9768,
    timezone: "Europe/Istanbul",
    general_location: { id: "35e70f67-d08a-440a-b50b-23273b742308" },
  },

  // Dubai, UAE
//   {
//     id: v4(),
//     name: "Burj Khalifa",
//     description:
//       "World's tallest skyscraper with observation decks and luxury amenities.",
//     location_picture:
//       "https://upload.wikimedia.org/wikipedia/commons/9/93/Burj_Khalifa.jpg",
//     latitude: 25.1972,
//     longitude: 55.2744,
//     timezone: "Asia/Dubai",
//     general_location: { id: "83bec53-e649-49ef-b2e3-adb702d2b43c" },
//   },
//   {
//     id: v4(),

//     name: "Dubai Mall",
//     description:
//       "One of the world's largest shopping malls with indoor attractions.",
//     location_picture:
//       "https://upload.wikimedia.org/wikipedia/commons/3/3e/Dubai_Mall.jpg",
//     latitude: 25.1975,
//     longitude: 55.2796,
//     timezone: "Asia/Dubai",
//     general_location: { id: "83bec53-e649-49ef-b2e3-adb702d2b43c" },
//   },

  // Cape Town, South Africa
  {
    id: v4(),

    name: "Table Mountain",
    description:
      "Famous flat-topped mountain offering panoramic views of Cape Town.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/1/12/Table_Mountain_Cape_Town.jpg",
    latitude: -33.9628,
    longitude: 18.4098,
    timezone: "Africa/Johannesburg",
    general_location: { id: "6ee6e4bd-db32-4089-9f0a-7b635253108f" },
  },
  {
    id: v4(),

    name: "Robben Island",
    description:
      "Historic island prison where Nelson Mandela was held, now a museum.",
    location_picture:
      "https://upload.wikimedia.org/wikipedia/commons/e/e3/Robben_Island_South_Africa.jpg",
    latitude: -33.806,
    longitude: 18.3665,
    timezone: "Africa/Johannesburg",
    general_location: { id: "6ee6e4bd-db32-4089-9f0a-7b635253108f" },
  },
];

module.exports = tripLocations;
