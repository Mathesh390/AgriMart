const errorHandler = (error, req, res, _next) => {
  console.error(error);

  if (error?.name === "ValidationError") {
    return res.status(400).json({
      message: "Invalid input data",
    });
  }

  if (error?.code === 11000) {
    return res.status(409).json({
      message: "Duplicate record already exists",
    });
  }

  res.status(500).json({
    message: "Something went wrong",
  });
};

export default errorHandler;