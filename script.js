
let habits = [
    { id: 1, name: "Drink Water", emoji: "💧", streak: 7, completed: false },
    { id: 2, name: "Reading", emoji: "📚", streak: 5, completed: false },
    { id: 3, name: "Exercise", emoji: "🏃", streak: 3, completed: false },
    { id: 4, name: "Meditation", emoji: "🧘", streak: 4, completed: false },
    { id: 5, name: "Coding", emoji: "💻", streak: 9, completed: false }
];

function renderHabits() {
    const habitList = document.getElementById("habit-list");

    habitList.innerHTML = habits.map(habit => `
        <div class="habit-card">
            <h3>${habit.emoji} ${habit.name}</h3>
            <p>🔥 ${habit.streak} days</p>
            <p>${habit.completed ? "Completed" : "Not completed"}</p>
        </div>
    `).join("");

    document.getElementById("total-habits").textContent = habits.length;

    document.getElementById("completed-today").textContent =
        habits.filter(habit => habit.completed).length;
}

function addHabit() {
    const input = document.getElementById("habit-input");
    const name = input.value.trim();

    if (name === "") {
        alert("Please enter a habit name!");
        return;
    }

    habits.push({
        id: Date.now(),
        name: name,
        emoji: "🌱",
        streak: 0,
        completed: false
    });

    input.value = "";
    renderHabits();
}

renderHabits();
