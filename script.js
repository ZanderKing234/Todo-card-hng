const checkbox = document.querySelector('[data-testid="test-todo-complete-toggle"]');
const dueDate = new Date("2026-04-16T18:00:00");
const timeRemainingEl = document.querySelector('[data-testid="test-todo-time-remaining"]');
const title = document.querySelector('[data-testid="test-todo-title"]');
const status = document.querySelector('[data-testid="test-todo-status"]');
checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    title.style.textDecoration = "line-through";
    status.textContent = "Done";

    status.classList.remove("status-pending");
    status.classList.add("status-done");

  } else {
    title.style.textDecoration = "none";
    status.textContent = "Pending";

    status.classList.remove("status-done");
    status.classList.add("status-pending");
  }
});
function updateTimeRemaining() {
  if (!timeRemainingEl) return
  const now = new Date();
  const diff = dueDate - now;

  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (diff <= 0) {
    timeRemainingEl.textContent = "Overdue!";
  } else if (days > 1) {
    timeRemainingEl.textContent = `Due in ${days} days`;
  } else if (days === 1) {
    timeRemainingEl.textContent = "Due tomorrow";
  } else if (hours >= 1) {
    timeRemainingEl.textContent = `Due in ${hours} hours`;
  } else {
    timeRemainingEl.textContent = `Due in ${minutes} minutes`;
  }
}
updateTimeRemaining();
setInterval(updateTimeRemaining, 60000);