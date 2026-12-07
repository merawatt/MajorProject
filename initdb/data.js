const sampleListings = [
  {
    title: "Coastal Cottage in Varkala",
    description:
      "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
    image: {
      filename: "varkala_cottage",
      url: "https://images.pexels.com/photos/1450360/pexels-photo-1450360.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=800",
    },
    price: 1500,
    location: "Varkala, Kerala",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [76.7179, 8.7379],
    },
  },
  {
    title: "Lakeside Cabin in Naukuchiatal",
    description:
      "Spend your days fishing and kayaking on the serene lake. This cozy cabin is perfect for outdoor enthusiasts.",
    image: {
      filename: "naukuchiatal_cabin",
      url: "https://images.pexels.com/photos/2961109/pexels-photo-2961109.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=800",
    },
    price: 900,
    location: "Naukuchiatal, Uttarakhand",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [79.6317, 29.4478],
    },
  },
  {
    title: "Hill Stay in Arunachal Pradesh",
    description:
      "Stay in the heart of the Northeast mountains. Perfect for adventure and cultural exploration!",
    image: {
      filename: "arunachal_stay",
      url: "https://images.pexels.com/photos/10585565/pexels-photo-10585565.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=800",
    },
    price: 1200,
    location: "Tawang, Arunachal Pradesh",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [91.8650, 27.5861],
    },
  },
  {
    title: "Ski Chalet with Himalayan Views in Auli",
    description:
      "Hit the slopes right from your doorstep in this ski-in/ski-out chalet nestled in the snow-capped hills of Auli.",
    image: {
      filename: "auli_ski_chalet",
      url: "https://images.pexels.com/photos/2873086/pexels-photo-2873086.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=800",
    },
    price: 3000,
    location: "Auli, Uttarakhand",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [79.3900, 30.6950],
    },
  },
  {
    title: "Hillside Cabin in Manali",
    description:
      "Unplug and unwind in this peaceful mountain cabin. Surrounded by nature, it's a perfect place to recharge.",
    image: {
      filename: "manali_cabin",
      url: "https://images.pexels.com/photos/939715/pexels-photo-939715.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=800",
    },
    price: 1000,
    location: "Manali, Himachal Pradesh",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [77.1090, 32.2396],
    },
  },
  {
    title: "Jungle Retreat near Jim Corbett",
    description:
      "Experience the thrill of the wild in a comfortable safari lodge. Spot wildlife right from your balcony.",
    image: {
      filename: "corbett_retreat",
      url: "https://images.pexels.com/photos/27219984/pexels-photo-27219984.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=800",
    },
    price: 2200,
    location: "Ramnagar, Uttarakhand",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [79.1245, 29.4086],
    },
  },
  {
    title: "Riverside Villa in Alappuzha",
    description:
      "Experience the charm of Kerala in this beautifully restored villa. Explore the rolling backwaters and lush landscapes.",
    image: {
      filename: "alappuzha_villa",
      url: "https://images.pexels.com/photos/1450360/pexels-photo-1450360.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=800",
    },
    price: 2500,
    location: "Alappuzha, Kerala",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [76.3344, 9.4981],
    },
  },
  {
    title: "Forest Cottage in Lansdowne",
    description:
      "Escape to the pine-covered hills of Lansdowne. This rustic cottage offers peace, fresh air, and scenic views.",
    image: {
      filename: "lansdowne_forest_cottage",
      url: "https://images.pexels.com/photos/247447/pexels-photo-247447.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=800",
    },
    price: 1100,
    location: "Lansdowne, Uttarakhand",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [78.6867, 29.8417],
    },
  },
  {
    title: "Treehouse Escape in Wayanad",
    description:
      "Live among the treetops in this unique treehouse retreat. A true nature lover's paradise.",
    image: {
      filename: "wayanad_treehouse",
      url: "https://images.pexels.com/photos/247447/pexels-photo-247447.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=800",
    },
    price: 800,
    location: "Wayanad, Kerala",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [76.0833, 11.6850],
    },
  },
  {
    title: "Riverside Homestay in Rishikesh",
    description:
      "A peaceful riverside stay near the Ganga. Perfect for yoga, meditation, and connecting with nature.",
    image: {
      filename: "rishikesh_riverside",
      url: "https://images.pexels.com/photos/3661775/pexels-photo-3661775.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=800",
    },
    price: 1600,
    location: "Rishikesh, Uttarakhand",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [78.2676, 30.0869],
    },
  },
  {
    title: "Beachfront Stay in Gokarna",
    description:
      "Step out of your door onto the sandy beach. This beachfront condo offers the ultimate relaxation.",
    image: {
      filename: "gokarna_beachfront",
      url: "https://images.pexels.com/photos/1078983/pexels-photo-1078983.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=800",
    },
    price: 2000,
    location: "Gokarna, Karnataka",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [74.4400, 14.5500],
    },
  },
  {
    title: "Luxury Penthouse in Bandra",
    description:
      "Indulge in luxury living with panoramic city views from this stunning penthouse apartment.",
    image: {
      filename: "bandra_penthouse",
      url: "https://images.pexels.com/photos/1450360/pexels-photo-1450360.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=800",
    },
    price: 3500,
    location: "Bandra, Mumbai, Maharashtra",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [72.8356, 19.0544],
    },
  },
];

module.exports = { data: sampleListings };
