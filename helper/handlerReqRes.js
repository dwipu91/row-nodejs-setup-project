const { StringDecoder } = require("string_decoder");
const url = require("url");
const routers = require("../routes");
const { notFoundHandlers } = require("../handlers/notFoundHandlers");

const handler = {};

handler.handleReqRes = (req, res) => {
  const parseUrl = url.parse(req.url, true);
  const path = parseUrl.pathname;
  const trimmedPath = path.replace(/^\/+|\/+$/g, "");
  const method = req.method.toLowerCase();
  const queryStringObject = parseUrl.query;
  const handlerObject = req.handlers;

  const requestProperties = {
    parseUrl,
    path,
    trimmedPath,
    method,
    queryStringObject,
    handlerObject,
  };

  const decoder = new StringDecoder("utf-8");

  let realData = "";

  //
  const chosenHandler = routers[trimmedPath]
    ? routers[trimmedPath]
    : notFoundHandlers;

  chosenHandler(requestProperties, (statusCode, payload) => {
    statusCode = typeof statusCode === "number" ? statusCode : 500;
    payload = typeof payload === "object" ? payload : {};

    const payloadString = JSON.stringify(payload);

    //
    res.writeHead(statusCode);
    res.end(payloadString);
  });

  req.on("data", (buffer) => {
    realData += decoder.write(buffer);
  });

  req.on("end", () => {
    realData += decoder.end();
    console.log(realData);
    res.end("hello world");
  });
};

module.exports = handler;
