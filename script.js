
const habits = [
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

function renderHabits() {
  const habitList = document.getElementById("habit-list");

  habitList.innerHTML = habits.map(function(habit) {
    return `
      <article class="habit-card">
        <div class="habit-emoji">${habit.emoji}</div>
        <h3 class="habit-name">${habit.name}</h3>
        <p class="habit-streak">🔥 ${habit.streak} days</p>
        <button class="btn" type="button">
          Complete
        </button>
      </article>
    `;
  }).join("");
}

renderHabits();

