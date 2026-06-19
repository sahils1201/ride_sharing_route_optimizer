const { optimizeRoute } = require("../algorithms/dijkstra");
const { locationLabels } = require("../data/cityGraph");

/**
 * Shared ride matching: finds overlapping paths and calculates detour/savings.
 */
function pathOverlap(pathA, pathB) {
  const setB = new Set(pathB);
  return pathA.filter((node) => setB.has(node));
}

function mergePaths(driverPath, passengerPickup, passengerDest) {
  const soloPassenger = optimizeRoute(passengerPickup, passengerDest, "distance");
  if (!soloPassenger) return null;

  const pickupOnRoute = driverPath.indexOf(passengerPickup);
  const destOnRoute = driverPath.indexOf(passengerDest);

  if (pickupOnRoute !== -1 && destOnRoute !== -1 && pickupOnRoute < destOnRoute) {
    const sharedSegment = driverPath.slice(pickupOnRoute, destOnRoute + 1);
    const overlap = pathOverlap(driverPath, soloPassenger.path);
    const sharedFare = Math.round(soloPassenger.fare * 0.65);
    const savings = Math.round(
      ((soloPassenger.fare - sharedFare) / soloPassenger.fare) * 100
    );
    const addedTime = Math.max(0, Math.round(soloPassenger.time * 0.15));

    return {
      compatible: true,
      existingRoute: driverPath,
      passengerRoute: soloPassenger.path,
      mergedRoute: [
        ...driverPath.slice(0, pickupOnRoute),
        ...sharedSegment,
        ...driverPath.slice(destOnRoute + 1),
      ].filter((v, i, arr) => i === 0 || v !== arr[i - 1]),
      sharedSegment,
      overlap,
      soloFare: soloPassenger.fare,
      sharedFare,
      savingsPercent: savings,
      addedTravelTime: addedTime,
      soloTime: soloPassenger.time,
      sharedTime: soloPassenger.time + addedTime,
      soloDistance: soloPassenger.distance,
      pickupLabel: locationLabels[passengerPickup] || passengerPickup,
      destinationLabel: locationLabels[passengerDest] || passengerDest,
    };
  }

  const detourRoute = optimizeRoute(
    driverPath[0],
    passengerDest,
    "distance"
  );
  const viaPickup = optimizeRoute(driverPath[0], passengerPickup, "distance");

  if (!detourRoute || !viaPickup) {
    return {
      compatible: false,
      message: "No compatible shared ride path found",
      existingRoute: driverPath,
      passengerRoute: soloPassenger.path,
    };
  }

  const detourExtra = Math.max(0, detourRoute.distance - driverPath.length);
  const sharedFare = Math.round(soloPassenger.fare * 0.7);
  const savings = Math.round(
    ((soloPassenger.fare - sharedFare) / soloPassenger.fare) * 100
  );

  return {
    compatible: detourExtra <= 8,
    existingRoute: driverPath,
    passengerRoute: soloPassenger.path,
    mergedRoute: [...new Set([...viaPickup.path, ...detourRoute.path])],
    detourKm: Math.round(detourExtra * 100) / 100,
    soloFare: soloPassenger.fare,
    sharedFare,
    savingsPercent: savings,
    addedTravelTime: Math.round(detourExtra * 2),
    soloTime: soloPassenger.time,
    sharedTime: soloPassenger.time + Math.round(detourExtra * 2),
    soloDistance: soloPassenger.distance,
    pickupLabel: locationLabels[passengerPickup] || passengerPickup,
    destinationLabel: locationLabels[passengerDest] || passengerDest,
    message:
      detourExtra > 8
        ? "Detour too long for efficient carpooling"
        : "Partial overlap — detour route available",
  };
}

function findMatches(activeRides, pickup, destination) {
  return activeRides
    .map((ride) => ({
      rideId: ride._id,
      driverRoute: ride.route,
      match: mergePaths(ride.route, pickup, destination),
    }))
    .filter((m) => m.match.compatible)
    .sort((a, b) => b.match.savingsPercent - a.match.savingsPercent);
}

module.exports = { pathOverlap, mergePaths, findMatches };
