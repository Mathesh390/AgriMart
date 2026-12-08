import jwt from "jsonwebtoken";

function getCookieValue(cookieHeader, name) {
  if (!cookieHeader) {
    return null;
  }

  const cookies = cookieHeader.split(";");
  for (const item of cookies) {
    const [key, ...rest] = item.trim().split("=");
    if (key === name) {
      return decodeURIComponent(rest.join("="));
    }
  }
  return null;
}

const socketAuth = (socket, next) => {
  try {
    const rawCookie = socket.handshake.headers.cookie;
    const token = getCookieValue(rawCookie, "token");

    if (!token) {
      return next(new Error("Please login first"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.user = decoded;
    next();
  } catch (err) {
    next(new Error("Invalid token"));
  }
};

export default socketAuth;