const http = require("http");
const server = http.createServer();

server.listen(5000, () => {
  console.log("server is runing on 5000 ");
});
