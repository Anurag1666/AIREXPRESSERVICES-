const generateShipmentId = () => {
  const date = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `AIX${date}${random}`;
};

module.exports = generateShipmentId;
