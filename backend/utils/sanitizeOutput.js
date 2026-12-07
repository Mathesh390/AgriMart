const sanitizeOutput = (text) => {
  return text
    .replace(/\*/g, "")
    .replace(/#/g, "")
    .trim();
};

export default sanitizeOutput;