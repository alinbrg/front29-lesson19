import { data } from "./data.js";
console.log("App initialized with data:", data);

const header = document.querySelector("header");
const headerLinks = header.querySelectorAll("a");
const firstSection = document.querySelector("section");
const firstATag = header.querySelector("a");
const cards = document.querySelector(".cards");

// console.log(header);
// console.log(headerLinks);

const readMoreLink = document.createElement("a");
// readMoreLink.innerText = "Read More";
readMoreLink.innerHTML = "<span>Read </span>More";
// console.log(readMoreLink);

readMoreLink.setAttribute("href", "#");

firstSection.appendChild(readMoreLink);
// firstSection.style.backgroundColor = "#f00";

// firstSection.insertAdjacentElement("beforebegin", readMoreLink);

firstSection.classList.add("bg-red");
// firstSection.classList.replace("bg-red", "bg-blue");

function renderCards() {
	return data.products
		.map((el) => {
			return `<img class="img" src="${el.imageUrl}" alt="${el.name}" />`;
		})
		.join("");
}

const clickFn = (event) => {
	event.preventDefault();
	// event.stopPropagation();
	// console.log("Clicked!", event.target);
	// firstSection.classList.toggle("bg-red");
	// console.log(renderCards());
	cards.innerHTML = renderCards();
};

readMoreLink.addEventListener("click", clickFn);
firstSection.addEventListener("click", (e) => {
	// console.log("Section clicked!", e.target);
	firstSection.querySelector("p").classList.toggle("bg-blue");
});
