const form = document.getElementById("feedbackForm");
const feedbackList = document.getElementById("feedbackList");

// Load saved feedbacks from local storage
let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
displayFeedbacks();

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const course = document.getElementById("course").value;
  const feedback = document.getElementById("feedback").value;
  const rating = document.querySelector("input[name='rating']:checked").value;

  const newFeedback = { name, email, course, feedback, rating };

  feedbacks.push(newFeedback);
  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

  displayFeedbacks();
  form.reset();
});

function displayFeedbacks() {
  feedbackList.innerHTML = "";
  feedbacks.forEach((f, index) => {
    const div = document.createElement("div");
    div.classList.add("feedback-card");
    div.innerHTML = `
      <p><b>${f.name}</b> (${f.email})</p>
      <p>📖 Course: <b>${f.course}</b></p>
      <p>⭐ Rating: ${f.rating}</p>
      <p>💬 ${f.feedback}</p>
      <button class="delete-btn" onclick="deleteFeedback(${index})">Delete</button>
    `;
    feedbackList.appendChild(div);
  });
}

function deleteFeedback(index) {
  feedbacks.splice(index, 1);
  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));
  displayFeedbacks();
}
