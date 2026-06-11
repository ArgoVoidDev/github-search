const searchInput = document.getElementById("searchInput");
const btn = document.getElementById("searchBtn");
const loadingText = document.getElementById("loadingText");
const errorText = document.getElementById("errorText");
const userCard = document.getElementById("userCard");

const getProfile = async () => {
  try {
    const username = searchInput.value.trim();

    if (username === "") {
      errorText.innerText = "Please write a username";
      userCard.innerHTML = "";
      return;
    }

    loadingText.innerText = "Searching...";

    userCard.innerHTML = "";
    errorText.innerText = "";

    const response = await fetch(`https://api.github.com/users/${username}`);

    if (!response.ok) {
      throw new Error("User Not Found");
    }

    const data = await response.json();

    userCard.innerHTML = `
      <div class="user-card">
        <img src="${data.avatar_url}" />
        <h2>${data.name}</h2>
        <p>${data.bio}</p>
        <div class="stats">
          <div class="stat">
            <span>${data.public_repos}</span>
            <span>Repos</span>
          </div>
          <div class="stat">
            <span>${data.followers}</span>
            <span>Followers</span>
          </div>
        </div>
      </div>
    `;
  } catch (error) {
    if (error.message === "User Not Found") {
      errorText.innerText = "User not found";
    } else {
      errorText.innerText = "A problem occurred";
    }
  } finally {
    loadingText.innerText = "";
  }
};

btn.addEventListener("click", getProfile);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    getProfile();
  }
});
