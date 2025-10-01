const api = "https://api.github.com/users/";

const main = document.getElementById("main");
const inputForm = document.getElementById("userInput");
const inputBox = document.getElementById("inputBox");

async function userGetFunction(username) {
    try {
        const response = await axios.get(`${api}${username}`);
        userCard(response.data);
        await repoGetFunction(username);
    } catch (err) {
        if (err.response && err.response.status === 404) {
            errorFunction("No profile with this username");
        } else {
            errorFunction("Something went wrong");
        }
    }
}

async function repoGetFunction(username) {
    try {
        const response = await axios.get(`${api}${username}/repos?sort=created`);
        repoCardFunction(response.data);
    } catch {
        errorFunction("Problem fetching repos");
    }
}

function userCard(user) {
    const id = user.name || user.login;
    const info = user.bio ? `<p>${user.bio}</p>` : "";
    const cardElement = `
    <div class="card">
        <div style="text-align:center;">
            <img src="${user.avatar_url}" alt="${user.name || user.login}" class="avatar">
        </div>
        <div class="user-info">
            <h2>${id}</h2>
            ${info}
            <ul>
                <li>${user.followers} <strong>Followers</strong></li>
                <li>${user.following} <strong>Following</strong></li>
                <li>${user.public_repos} <strong>Repos</strong></li>
            </ul>
            <div id="repos"></div>
        </div>
    </div>`;
    main.innerHTML = cardElement;
}

function errorFunction(error) {
    main.innerHTML = `<div class="card"><h1>${error}</h1></div>`;
}

function repoCardFunction(repos) {
    const reposElement = document.getElementById("repos");
    reposElement.innerHTML = ""; // Clear previous repos
    for (let i = 0; i < 5 && i < repos.length; i++) {
        const repo = repos[i];
        const repoEl = document.createElement("a");
        repoEl.classList.add("repo");
        repoEl.href = repo.html_url;
        repoEl.target = "_blank";
        repoEl.innerText = repo.name;
        reposElement.appendChild(repoEl);
    }
}

inputForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = inputBox.value.trim();
    if (user) {
        userGetFunction(user);
        inputBox.value = "";
    }
});
