const btn = document.getElementById("button-random-dog");
const content = document.getElementById("content");
const img = document.createElement("img");
const breedBtn = document.getElementById("button-show-breed");
const breedInput = document.getElementById("input-breed");
const subBreedBtn = document.getElementById("button-show-sub-breed");
const allBtn = document.getElementById("button-show-all");

function showImg(url) {
    content.innerHTML = "";
    content.appendChild(img);
    img.src = url;
    breedInput.style.borderColor = "";
}

function showMessage(text) {
    content.innerHTML = "";
    const p = document.createElement("p");
    p.textContent = text;
    content.appendChild(p);
    breedInput.style.borderColor = "red";
}

async function inputBreed() {
    const inputValue = breedInput.value.trim().toLowerCase();
    try {
        const response = await fetch(`https://dog.ceo/api/breed/${inputValue}/images/random`);
        const data = await response.json();
        if (data.status === "error") {
            showMessage("Breed not found!")
            return;
        }
        showImg(data.message);
    } catch (error) {
        console.error(error);
        showMessage("Something went wrong!");
    }
}

async function inputSubBreed() {
    const inputValue = breedInput.value.trim().toLowerCase();
    try {
        const response = await fetch(`https://dog.ceo/api/breed/${inputValue}/list`);
        const data = await response.json();
        if (data.status === "error") {
            showMessage("Breed not found!");
            return;
        } else if (data.message.length === 0) {
            showMessage("No sub-breeds found!");
            return;
        }
        content.innerHTML = "";
        const list = document.createElement("ol");
        content.appendChild(list);
        data.message.forEach(element => {
            let liElement = document.createElement("li");
            list.appendChild(liElement);
            liElement.textContent = element;
        })
    } catch (error) {
        console.error(error);
        showMessage("Something went wrong!");
    }
}

async function random() {
    try {
        const response = await fetch("https://dog.ceo/api/breeds/image/random");
        const data = await response.json();
        showImg(data.message);
    } catch (error) {
        console.error(error);
        showMessage("Something went wrong!");
    }
}

async function showAll() {
    try {
        const response = await fetch("https://dog.ceo/api/breeds/list/all");
        const data = await response.json();
        content.innerHTML = "";
        breedInput.style.borderColor = "";
        const list = document.createElement("ol");
        content.appendChild(list);
        for (let i in data.message) {
            const liElement = document.createElement("li");
            liElement.textContent = i;
            list.appendChild(liElement);
            if (data.message[i].length > 0) {
                const ulList = document.createElement("ul");
                liElement.appendChild(ulList);
                data.message[i].forEach(element => {
                    const ulElement = document.createElement("li");
                    ulElement.textContent = element;
                    ulList.appendChild(ulElement);
                });
            }
        }
    } catch (error) {
        console.error(error);
        showMessage("Something went wrong!");
    }
}

btn.addEventListener("click", random);
breedBtn.addEventListener("click", inputBreed);
subBreedBtn.addEventListener("click", inputSubBreed);
allBtn.addEventListener("click", showAll);