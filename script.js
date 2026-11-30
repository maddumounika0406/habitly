
// Habitly - Week 2

// 1. Store habits in an array
let habits = [
    {
        id: 1,
        name: "Drink Water",
        emoji: "💧",
        streak: 7,
        completed: false
    },
    {
        id: 2,
        name: "Reading",
        emoji: "📚",
        streak: 5,
        completed: false
    },
    {
        id: 3,
        name: "Exercise",
        emoji: "🏃",
        streak: 3,
        completed: false
    },
    {
        id: 4,
        name: "Meditation",
        emoji: "🧘",
        streak: 4,
        completed: false
    },
    {
        id: 5,
        name: "Coding",
        emoji: "💻",
        streak: 9,
        completed: false
    }
];

// 2. Display habits on the webpage
function renderHabits() {

    const habitList = document.getElementById("habit-list");

    habitList.innerHTML = habits.map(function(habit) {

        return `
            <article class="habit-card">
                <div class="habit-emoji">${habit.emoji}</div>

                <h3 class="habit-name">${habit.name}</h3>

                <p class="habit-streak">
                    🔥 ${habit.streak} days
                </p>

                <button class="btn" type="button">
                    Complete
                </button>
            </article>
        `;

    }).join("");

}

// 3. Add a new habit
function addHabit() {

    const input = document.getElementById("habit-input");

    const habitName = input.value.trim();

    if (habitName === "") {
        alert("Please enter a habit name!");
        return;
    }

    const newHabit = {
        id: Date.now(),
        name: habitName,
        emoji: "🌱",
        streak: 0,
        completed: false
    };

    habits.push(newHabit);

    input.value = "";

    renderHabits();

}

// 4. Connect the Add Habit button
document.getElementById("add-habit-btn")
    .addEventListener("click", addHabit);

// 5. Allow adding habits by pressing Enter
document.getElementById("habit-input")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            addHabit();
        }

    });

// Display initial habits
renderHabits();
