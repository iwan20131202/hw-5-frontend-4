// Масив можливих клавіш
const keys = [
  'a','b','c','d','e','f','g','h','i','j','k','l','m',
  'n','o','p','q','r','s','t','u','v','w','x','y','z'
];

// Індекс потрібної клавіші
let currentKeyIndex = 0;

// Отримуємо елементи
const keyEl = document.getElementById("key");
const newGameBtn = document.getElementById("new-game");

// Встановлення стартової клавіші
function setNewKey() {
  currentKeyIndex = Math.floor(Math.random() * keys.length);
  keyEl.textContent = keys[currentKeyIndex];
}

// Почати гру спочатку
function startGame() {
  setNewKey();
  PNotify.success({
    text: "Нова гра розпочата!",
    delay: 1500,
  });
}

startGame();

// Обробник keydown — логіка гри
document.addEventListener("keydown", (event) => {
  const pressedKey = event.key.toLowerCase();

  if (pressedKey === keys[currentKeyIndex]) {
    // Правильно
    PNotify.success({
      text: `Правильно! Нова клавіша згенерована.`,
      delay: 1000,
    });

    setNewKey();
  } else {
    // Неправильно
    PNotify.error({
      text: `Помилка! Ви натиснули "${pressedKey}", а треба "${keys[currentKeyIndex]}"`,
      delay: 1500,
    });
  }
});

// Блокуємо поведінку keypress (вимога завдання)
document.addEventListener("keypress", (event) => {
  event.preventDefault();
});

// Кнопка "Нова гра"
newGameBtn.addEventListener("click", startGame);
