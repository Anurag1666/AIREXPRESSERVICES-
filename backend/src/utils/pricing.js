const speedMultipliers = {
  Standard: 1,
  Express: 1.45,
  Priority: 1.9,
};

const packageMultipliers = {
  Document: 0.85,
  Parcel: 1,
  Fragile: 1.25,
  Heavy: 1.5,
};

const calculatePrice = ({ weight = 1, distance = 1, deliverySpeed = "Standard", packageType = "Parcel" }) => {
  const base = Number(process.env.BASE_SHIPMENT_PRICE || 80);
  const safeWeight = Math.max(Number(weight), 0.5);
  const safeDistance = Math.max(Number(distance), 1);
  const speed = speedMultipliers[deliverySpeed] || 1;
  const type = packageMultipliers[packageType] || 1;
  return Math.ceil((base + safeWeight * 35 + safeDistance * 4.5) * speed * type);
};

module.exports = { calculatePrice, speedMultipliers, packageMultipliers };
