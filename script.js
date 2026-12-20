let explore = document.getElementById("explore");
let bar = document.getElementById("selected");
let count = document.getElementById("count");
let list = document.getElementById("project-list");
let options = document.querySelectorAll("#project-list button");
let cards = document.querySelectorAll(".flexRowToHorizontal .card");

let chosen = -1;

function toggleList() {
  list.classList.toggle("open");
}

function chooseProject(event) {
    let picked = event.target;
    for (let i = 0; i < options.length; i++) {
        options[i].classList.remove("active");
        if (options[i] === picked) {
        options[i].classList.add("active");
        chosen = i;
        count.textContent = "[ 0"+(i+1)+" / 02 ]";
        }
    }
    list.classList.remove("open");
}

function exploreProject() {
    if (chosen == -1) {
        toggleList();
        return;
    }
    for (let i = 0; i < cards.length; i++) {
        if (i == chosen) {
            cards[i].classList.add("picked");
            cards[i].classList.remove("dim");
        } else {
            cards[i].classList.remove("picked");
            cards[i].classList.add("dim");
        }
    }
}

bar.addEventListener("click", toggleList);
explore.addEventListener("click", exploreProject);
for (let i = 0; i < options.length; i++) {
    options[i].addEventListener("click", chooseProject);
}
