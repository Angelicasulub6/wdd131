const mainnav = document.querySelector('.navigation');
const hambutton = document.querySelector('#menu');

  hambutton.addEventListener('click', () => {
	mainnav.classList.toggle('show');
	hambutton.classList.toggle('show');
});

const tours = [
  {
    id: "t1",
    name: "Cultural tour",
  },
  {
    id: "t2",
    name: "Gastronomic tour",
  },
  {
    id: "t3",
    name: "Adventure tour",
  },
  {
    id: "t4",
    name: "Historical tour",
  }
];

const selectTour = document.querySelector("#tour");

if (selectTour) {
    tours.forEach(tour => {
        let option = document.createElement("option");

        option.value = tour.id;
        option.textContent = tour.name;

        selectTour.appendChild(option);
    });
}



const formCounter = document.getElementById("formCounter");

if (formCounter) {
    let count = Number(localStorage.getItem("completedForms")) || 0;

    count++;

    localStorage.setItem("completedForms", count);
    formCounter.textContent = count;
}