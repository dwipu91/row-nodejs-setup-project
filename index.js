const http = require("http");

const { handleReqRes } = require("./helper/handlerReqRes");

const app = {};
app.config = {
  port: 3000,
};

app.createServer = () => {
  const server = http.createServer(app.handlerReqRes);

  server.listen(app.config.port, () => {
    console.log(`server is ran on ${app.config.port} port `);
  });
};

app.handlerReqRes = handleReqRes;

app.createServer();
