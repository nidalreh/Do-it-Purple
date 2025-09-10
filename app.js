const todoForm = document.querySelector('form');
const todoInput = document.getElementById('todo-input');
const todoListUL = document.getElementById('todo-list');

let allTodos = getTodos();
updateTodoList();

todoForm.addEventListener('submit', function(e){
    e.preventDefault();
    addTodo();
})

function addTodo(){
    const todoText = todoInput.value.trim();
    if(todoText.length > 0){
        const todoObject = {
            text: todoText,
            completed: false
        }
        allTodos.push(todoObject);
        updateTodoList();
        saveTodos();
        todoInput.value = "";
    }  
}
function updateTodoList(){
    todoListUL.innerHTML = "";
    allTodos.forEach((todo, todoIndex)=>{
        todoItem = createTodoItem(todo, todoIndex);
        todoListUL.append(todoItem);
    })
}
function createTodoItem(todo, todoIndex){
    const todoId = "todo-"+todoIndex;
    const todoLI = document.createElement("li");
    const todoText = todo.text;
    todoLI.className = "todo";
    todoLI.innerHTML = `
        <input type="checkbox" id="${todoId}">
        <label class="custom-checkbox" for="${todoId}">
            <svg fill="transparent" xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>
        </label>
        <label for="${todoId}" class="todo-text">
            ${todoText}
        </label>
        <button class="delete-button">
            <svg fill="var(--secondary-color)" xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
        </button>
    `
    const deleteButton = todoLI.querySelector(".delete-button");
    deleteButton.addEventListener("click", ()=>{
        deleteTodoItem(todoIndex);
    })
    const checkbox = todoLI.querySelector("input");
    checkbox.addEventListener("change", ()=>{
        allTodos[todoIndex].completed = checkbox.checked;
        saveTodos();
    })
    checkbox.checked = todo.completed;
    return todoLI;
}
function deleteTodoItem(todoIndex){
    allTodos = allTodos.filter((_, i)=> i !== todoIndex);
    saveTodos();
    updateTodoList();
}
function saveTodos(){
    const todosJson = JSON.stringify(allTodos);
    localStorage.setItem("todos", todosJson);
}
function getTodos(){
    const todos = localStorage.getItem("todos") || "[]";
    return JSON.parse(todos);
}
let timer;
let timeLeft;
let isRunning = false;

const timerDisplay = document.getElementById("timer");
const sessionTime = document.getElementById("sessionTime");
const breakTime = document.getElementById("breakTime");
const alarmSound = document.getElementById("alarmSound");

document.getElementById("startBtn").addEventListener("click", startTimer);
document.getElementById("pauseBtn").addEventListener("click", pauseTimer);
document.getElementById("resetBtn").addEventListener("click", resetTimer);

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  timeLeft = parseInt(sessionTime.value);
  updateDisplay();
  timer = setInterval(() => {
    timeLeft--;
    updateDisplay();
    if (timeLeft <= 0) {
      clearInterval(timer);
      alarmSound.play();
      alert("Study session finished! Take a break 😎");
      startBreak();
    }
  }, 1000);
}

function startBreak() {
  timeLeft = parseInt(breakTime.value);
  timer = setInterval(() => {
    timeLeft--;
    updateDisplay();
    if (timeLeft <= 0) {
      clearInterval(timer);
      alarmSound.play();
      alert("Break over! Back to work 💪");
      isRunning = false;
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  timerDisplay.textContent = "00:00";
}

function updateDisplay() {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;
  timerDisplay.textContent = 
    `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}
const quotes = [
  "وَاصْبِرْ وَمَا صَبْرُكَ إِلَّا بِاللَّهِ﴾ (النحل:127)﴿",
  "إِنَّ مَعَ الْعُسْرِ يُسْرًا﴾ (الشرح:6)﴿",
  "لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ﴾ (الزمر:53)﴿",
  "فَاذْكُرُونِي أَذْكُرْكُمْ﴾ (البقرة:152)﴿",
  "وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ﴾ (هود:88)﴿",
  "وَعَسَى أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ﴾ (البقرة:216)﴿",
  "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا﴾ (الشرح:5)﴿",
  "وَتَوَكَّلْ عَلَى اللَّهِ وَكَفَى بِاللَّهِ وَكِيلًا﴾ (الأحزاب:3)﴿",
  "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ﴾ (البقرة:153)﴿",
  "وَعَلَى اللَّهِ فَتَوَكَّلُوا إِن كُنتُم مُّؤْمِنِينَ﴾ (المائدة:23)﴿",
  "الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ﴾ (الرعد:28)﴿",
  "وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ﴾ (الأعراف:156)﴿",
  "إِنَّ رَبِّي لَسَمِيعُ الدُّعَاءِ﴾ (إبراهيم:39)﴿",
  "وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ﴾ (الحديد:4)﴿",
  "إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ﴾ (آل عمران:159)﴿",
  "ادْعُونِي أَسْتَجِبْ لَكُمْ﴾ (غافر:60)﴿",
  "وَرَفَعْنَا لَكَ ذِكْرَكَ﴾ (الشرح:4)﴿",
  "إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ﴾ (البقرة:222)﴿",
  "مَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ﴾ (الطلاق:3)﴿",
  "قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا﴾ (التوبة:51)﴿",
  "إِنَّ اللَّهَ غَفُورٌ رَّحِيمٌ﴾ (البقرة:199)﴿",
  "وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ﴾ (آل عمران:134)﴿",
  "إِنَّهُ كَانَ بِكُمْ رَحِيمًا﴾ (الحديد:9)﴿",
  "إِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ﴾ (التوبة:120)﴿",
  "وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ﴾ (المائدة:120)﴿"
];


const quoteBox = document.getElementById("quoteBox");
let index = 0;

function showQuote() {
  quoteBox.style.opacity = 0; // fade out
  setTimeout(() => {
    quoteBox.textContent = quotes[index];
    quoteBox.style.opacity = 1; // fade in
    index = (index + 1) % quotes.length;
  }, 1500); // مدة الاختفاء
}

showQuote();
setInterval(showQuote, 7000); // كل 7 ثواني يتبدل
