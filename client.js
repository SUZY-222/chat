const socket = io();

// ユーザー名とメッセージフォームを取得
const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');
const usernameInput = document.getElementById('username');
const messagesDiv = document.getElementById('messages');

let myName = '';

// メッセージを送信
messageForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!usernameInput.value.trim() || !messageInput.value.trim()) return;

  myName = usernameInput.value.trim();
  const msg = messageInput.value.trim();

  socket.emit('chat message', {
    username: myName,
    message: msg
  });

  // 自分のメッセージも表示
  addMessage(myName, msg, true);

  messageInput.value = '';
});

// メッセージ受信時
socket.on('chat message', (data) => {
  // 自分の送信分は二重表示しない
  if (data.username === myName) return;
  addMessage(data.username, data.message, false);
});

// メッセージ描画
function addMessage(username, message, isMine) {
  const div = document.createElement('div');
  div.className = 'message ' + (isMine ? 'mine' : 'other');
  div.innerHTML = `<span class="username">${username}</span>${message}`;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}