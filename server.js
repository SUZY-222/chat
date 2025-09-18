const express = require("express");
const app = express();
const http = require("http").Server(app);
const io = require("socket.io")(http);

const PORT = process.env.PORT || 3000;

// 静的ファイルを公開
app.use(express.static(__dirname));

// クライアントからの接続を監視
io.on("connection", (socket) => {
  // チャットメッセージ受信時
  socket.on("chat message", (data) => {
    // 送信元以外の全員にブロードキャスト
    socket.broadcast.emit("chat message", data);
  });
});

// サーバー起動
http.listen(PORT, () => {
  console.log(`Server is running: http://localhost:${PORT}`);
});