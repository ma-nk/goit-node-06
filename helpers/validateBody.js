import HttpError from "./HttpError.js";

const validateBody = (schema) => {
  const func = (req, _, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      console.log("Validation error:", error.message);
      console.log("Request body:", req.body);
      next(HttpError(400, error.message));
    } else {
      next();
    }
  };

  return func;
};

export default validateBody;
