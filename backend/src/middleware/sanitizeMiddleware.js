const sanitizeValue = (value) => {
  if (!value || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(sanitizeValue);

  Object.keys(value).forEach((key) => {
    const sanitizedKey = key.replace(/\$/g, "").replace(/\./g, "");
    const current = sanitizeValue(value[key]);
    if (sanitizedKey !== key) {
      delete value[key];
      value[sanitizedKey] = current;
    } else {
      value[key] = current;
    }
  });

  return value;
};

const sanitizeRequest = (req, res, next) => {
  sanitizeValue(req.body);
  sanitizeValue(req.params);
  sanitizeValue(req.query);
  next();
};

module.exports = sanitizeRequest;
