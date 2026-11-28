const form = document.getElementById("clientForm");
const message = document.getElementById("message");
const clientsList = document.getElementById("clientsList");

// Get clients from PHP and display them.
async function loadClients() {
    try {
        const response = await fetch("add_client.php");
        const clients = await response.json();

        if (clients.length === 0) {
            clientsList.textContent = "No clients yet. Add your first client above.";
            return;
        }

        const table = document.createElement("table");
        table.innerHTML = `
            <thead>
                <tr><th>#</th><th>Name</th><th>Email</th></tr>
            </thead>
            <tbody></tbody>
        `;

        const tbody = table.querySelector("tbody");

        clients.forEach((client) => {
            const row = document.createElement("tr");
            const idCell = document.createElement("td");
            const nameCell = document.createElement("td");
            const emailCell = document.createElement("td");

            idCell.textContent = client.id;
            nameCell.textContent = client.name;
            emailCell.textContent = client.email;

            row.append(idCell, nameCell, emailCell);
            tbody.appendChild(row);
        });

        clientsList.replaceChildren(table);
    } catch (error) {
        clientsList.textContent = "Could not load clients. Make sure you run the project with PHP.";
    }
}

// Send the form data to PHP.
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    try {
        const response = await fetch("add_client.php", {
            method: "POST",
            body: formData
        });
        const result = await response.json();

        message.textContent = result.message;
        message.className = response.ok ? "success" : "error";

        if (response.ok) {
            form.reset();
            loadClients();
        }
    } catch (error) {
        message.textContent = "Something went wrong. Please try again.";
        message.className = "error";
    }
});

loadClients();
