const movieSelect = document.querySelector("#movie-select");
const sessionSelect = document.querySelector("#session-select");
const seatGrid = document.querySelector("#seat-grid");
const selectedSeatsText = document.querySelector("#selected-seats");
const ticketCount = document.querySelector("#ticket-count");
const confirmButton = document.querySelector("#confirm-button");
const bookingMessage = document.querySelector("#booking-message");

const rows = ["A", "B", "C", "D", "E", "F"];
const seatsPerRow = 12;

const selectedSeats = new Set();

// Ocupações de demonstração, separadas por filme e sessão.
const occupiedSeatsBySession = {
  "todo-mundo-odeia-john": {
    manha: ["A3", "A4", "C9", "E6"],
    tarde: ["B2", "B3", "D8"],
    noite: ["A1", "F10", "F11"]
  },
  "antes-que-esfrie": {
    manha: ["A5", "C4", "C5"],
    tarde: ["B7", "D2", "E9"],
    noite: ["A10", "B10", "F3"]
  },
  "cena-oculta": {
    manha: ["B4", "D4", "E4"],
    tarde: ["A8", "C8", "F8"],
    noite: ["A2", "C2", "E2"]
  }
};

function getOccupiedSeats(movieId, sessionId) {
  return occupiedSeatsBySession[movieId]?.[sessionId] ?? [];
}

function renderSeats() {
  const occupiedSeats = getOccupiedSeats(movieSelect.value, sessionSelect.value);
  seatGrid.innerHTML = "";

  rows.forEach((rowLetter) => {
    const row = document.createElement("div");
    row.className = "seat-row";

    const rowLabel = document.createElement("span");
    rowLabel.className = "row-label";
    rowLabel.textContent = rowLetter;
    row.appendChild(rowLabel);

    for (let number = 1; number <= seatsPerRow; number++) {
      const seatId = `${rowLetter}${number}`;
      const seatButton = document.createElement("button");
      const isOccupied = occupiedSeats.includes(seatId);
      const isSelected = selectedSeats.has(seatId);

      seatButton.type = "button";
      seatButton.className = "seat";
      seatButton.textContent = number;
      seatButton.setAttribute("aria-label", `Assento ${seatId}${isOccupied ? ", ocupado" : isSelected ? ", selecionado" : ", disponível"}`);

      if (isOccupied) {
        seatButton.classList.add("occupied");
        seatButton.disabled = true;
        seatButton.title = `Assento ${seatId} ocupado`;
      } else {
        seatButton.title = `Assento ${seatId}`;
        if (isSelected) {
          seatButton.classList.add("selected");
          seatButton.setAttribute("aria-pressed", "true");
        } else {
          seatButton.setAttribute("aria-pressed", "false");
        }
        seatButton.addEventListener("click", () => toggleSeat(seatId));
      }

      row.appendChild(seatButton);
    }

    seatGrid.appendChild(row);
  });

  updateSummary();
}

function toggleSeat(seatId) {
  const occupiedSeats = getOccupiedSeats(movieSelect.value, sessionSelect.value);

  if (occupiedSeats.includes(seatId)) {
    return;
  }

  if (selectedSeats.has(seatId)) {
    selectedSeats.delete(seatId);
  } else {
    selectedSeats.add(seatId);
  }

  bookingMessage.textContent = "";
  renderSeats();
}

function updateSummary() {
  const seats = [...selectedSeats].sort((a, b) => {
    const rowA = a.charCodeAt(0);
    const rowB = b.charCodeAt(0);
    if (rowA !== rowB) return rowA - rowB;
    return Number(a.slice(1)) - Number(b.slice(1));
  });

  selectedSeatsText.textContent = seats.length
    ? `Assentos selecionados: ${seats.join(", ")}`
    : "Nenhum assento selecionado.";

  ticketCount.textContent = `${seats.length} ${seats.length === 1 ? "ingresso" : "ingressos"}`;
  confirmButton.disabled = seats.length === 0;
}

function confirmBooking() {
  if (selectedSeats.size === 0) {
    bookingMessage.textContent = "Selecione pelo menos um assento antes de confirmar.";
    return;
  }

  const movieId = movieSelect.value;
  const sessionId = sessionSelect.value;

  if (!occupiedSeatsBySession[movieId]) {
    occupiedSeatsBySession[movieId] = {};
  }
  if (!occupiedSeatsBySession[movieId][sessionId]) {
    occupiedSeatsBySession[movieId][sessionId] = [];
  }

  const confirmedSeats = [...selectedSeats];
  occupiedSeatsBySession[movieId][sessionId].push(...confirmedSeats);
  selectedSeats.clear();

  renderSeats();
  bookingMessage.textContent = `Retirada simulada com sucesso! Lugares confirmados: ${confirmedSeats.join(", ")}.`;
}

function changeSession() {
  selectedSeats.clear();
  bookingMessage.textContent = "";
  renderSeats();
}

movieSelect.addEventListener("change", changeSession);
sessionSelect.addEventListener("change", changeSession);
confirmButton.addEventListener("click", confirmBooking);

document.querySelectorAll("[data-movie]").forEach((button) => {
  button.addEventListener("click", () => {
    movieSelect.value = button.dataset.movie;
    changeSession();
    document.querySelector("#ingressos").scrollIntoView({ behavior: "smooth" });
  });
});

renderSeats();
