const athletes = [
    { id: 1, user: "jUAn pErez", status: "inactive", points: 45 },
    { id: 2, user: "mArIa gArCiA", status: "active", points: 88 },
    { id: 3, user: "cArLoS rOdrIguEz", status: "inactive", points: 12 },
    { id: 4, user: "lUciA fErNAnDeZ", status: "active", points: 95 },
    { id: 5, user: "pAbLo mArTiN", status: "inactive", points: 30 }
];

function getAthletes() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(athletes);
        }, 1200);
    });
}

async function loadDashboard() {
    try {
        const data = await getAthletes();

        const transformed = data.map((athlete) => ({
            ...athlete,
            user: athlete.user.toUpperCase(),
            level: athlete.points > 50 ? "Elite" : "Amateur"
        }));

        renderAthletes(transformed);

    } catch (error) {
        console.error(error);
    }
}

function renderAthletes(data) {

    const container = document.getElementById("athletes-container");
    container.innerHTML = "";

    data.forEach((athlete) => {

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${athlete.user}</h3>
            <p>Puntos: ${athlete.points}</p>
            <p>Nivel: ${athlete.level}</p>
            <p>Status: <span class="status">${athlete.status}</span></p>
            <button>Comprar</button>
        `;

        const button = card.querySelector("button");

        button.addEventListener("click", () => {
            athlete.status = "active";
            card.classList.add("active");
            card.querySelector(".status").textContent = "active";
        });

        container.appendChild(card);
    });
}

loadDashboard();

