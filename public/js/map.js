if (mapToken) {
    mapboxgl.accessToken = mapToken;
    const map = new mapboxgl.Map({
      container: 'map',
      style: 'mapbox://styles/mapbox/streets-v12',
      center: coordinates, 
      zoom: 8,
    });

    if (coordinates) {
      const marker = new mapboxgl.Marker({color: "red"})
          .setLngLat(coordinates)
          .setPopup(
              new mapboxgl.Popup({ offset: 25 })
                  .setHTML(`<h3>${listing.location}<h3>`)
          )
          .addTo(map);
    } else {
      console.warn("Coordinates are missing.");
    }
  } else {
    console.warn("Mapbox token is missing.");
  }
  