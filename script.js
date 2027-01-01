const lessonsContainer = document.getElementById("lessons");
const search = document.getElementById("search");

function displayLessons() {
  lessonsContainer.innerHTML = "";

  for (let day = 1; day <= 102; day++) {
    const number = String(day).padStart(3, "0");
    const title = `Day ${day}`;

    if (!title.toLowerCase().includes(search.value.toLowerCase())) {
      continue;
    }

    const card = document.createElement("div");
    card.className = "lesson";

    const link = document.createElement("a");
    link.href = `lessons/day-${number}.html`;
    link.textContent = title;

    const description = document.createElement("p");
    description.textContent = "Embedded Systems Lesson";

    card.appendChild(link);
    card.appendChild(description);
    lessonsContainer.appendChild(card);
  }
}

search.addEventListener("input", displayLessons);

document.getElementById("progressText").textContent =
  "0 of 102 lessons completed";

displayLessons();
