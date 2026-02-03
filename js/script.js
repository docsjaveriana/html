const metrics = {
    total: 12450,
    awaiting: 3860,
    completed: 7425,
    attention: 245,
};

const processes = [
    {
        id: 1256,
        requester: "George Llanes",
        subject: "Support for theme",
        assignee: "Lauren Deo",
        priority: "low",
        status: "open",
        created: "2024-12-23",
        due: "2024-12-25"
    },
    {
        id: 1257,
        requester: "Alex Morgan",
        subject: "Bug in checkout",
        assignee: "Maria Garcia",
        priority: "medium",
        status: "pending",
        created: "2024-12-23",
        due: "2024-12-26"
    },
    {
        id: 1258,
        requester: "Chris Evans",
        subject: "Feature request",
        assignee: "Emily Stone",
        priority: "high",
        status: "open",
        created: "2024-12-22",
        due: "2024-12-27"
    },
    {
        id: 1259,
        requester: "Emma Watson",
        subject: "Login issue",
        assignee: "Oliver Twist",
        priority: "low",
        status: "pending",
        created: "2024-12-21",
        due: "2024-12-25"
    },
    {
        id: 1260,
        requester: "Sophia Lee",
        subject: "Payment gateway error",
        assignee: "William Brown",
        priority: "high",
        status: "resolved",
        created: "2024-12-20",
        due: "2024-12-23"
    },
    {
        id: 1261,
        requester: "Isabella Taylor",
        subject: "UI enhancement request",
        assignee: "Liam Davis",
        priority: "medium",
        status: "progress",
        created: "2024-12-19",
        due: "2024-12-24"
    },
    {
        id: 1262,
        requester: "James Wilson",
        subject: "Data sync failure",
        assignee: "Ava Johnson",
        priority: "high",
        status: "pending",
        created: "2024-12-18",
        due: "2024-12-23"
    },
    {
        id: 1263,
        requester: "Mia Chen",
        subject: "Security hardening",
        assignee: "Noah Patel",
        priority: "high",
        status: "open",
        created: "2024-11-12",
        due: "2024-12-09"
    },
    {
        id: 1264,
        requester: "Lucas Perez",
        subject: "Workflow automation",
        assignee: "Sofia Navarro",
        priority: "medium",
        status: "pending",
        created: "2024-09-02",
        due: "2024-09-12"
    }
];

// Lightweight state store for filtros y paginación.
const state = {
    page: 1,
    pageSize: 7,
    period: "all",
    search: "",
    get filteredRows() {
        return processes.filter((item) => {
            const matchesSearch = item.assignee.toLowerCase().includes(this.search.toLowerCase());
            const withinPeriod = checkPeriod(item.created, this.period);
            return matchesSearch && withinPeriod;
        });
    }
};

const bodyRef = document.getElementById("processBody");
const summaryRef = document.getElementById("tableSummary");
const pageLabelRef = document.getElementById("pageLabel");
const prevBtn = document.getElementById("prevPage");
const nextBtn = document.getElementById("nextPage");
const pageSizeSelect = document.getElementById("pageSize");
const searchInput = document.getElementById("search");
const chips = document.querySelectorAll(".chip");
const statElements = document.querySelectorAll("[data-stat]");

renderStats();
renderTable();

pageSizeSelect.addEventListener("change", (event) => {
    state.pageSize = Number(event.target.value);
    state.page = 1;
    renderTable();
});

searchInput.addEventListener("input", (event) => {
    state.search = event.target.value.trim();
    state.page = 1;
    renderTable();
});

chips.forEach((chip) => {
    chip.addEventListener("click", () => {
        chips.forEach((btn) => btn.classList.remove("active"));
        chip.classList.add("active");
        state.period = chip.dataset.period;
        state.page = 1;
        renderTable();
    });
});

prevBtn.addEventListener("click", () => {
    state.page = Math.max(1, state.page - 1);
    renderTable();
});

nextBtn.addEventListener("click", () => {
    const maxPage = Math.ceil(state.filteredRows.length / state.pageSize) || 1;
    state.page = Math.min(maxPage, state.page + 1);
    renderTable();
});

function renderStats() {
    statElements.forEach((el) => {
        const key = el.dataset.stat;
        el.textContent = metrics[key].toLocaleString("es-ES");
    });
}

function renderTable() {
    const rows = state.filteredRows;
    const start = (state.page - 1) * state.pageSize;
    const end = start + state.pageSize;
    const pageItems = rows.slice(start, end);

    if (!pageItems.length) {
        bodyRef.innerHTML = `<tr><td colspan="9" class="empty">No se encontraron procesos.</td></tr>`;
    } else {
        bodyRef.innerHTML = pageItems
            .map((item) => {
                const created = formatDate(item.created);
                const due = formatDate(item.due);
                return `
                <tr>
                    <td data-label="ID">#${item.id}</td>
                    <td data-label="Requester">
                        <div class="requester">
                            <div class="avatar">${initials(item.requester)}</div>
                            <div>
                                <strong>${item.requester}</strong>
                            </div>
                        </div>
                    </td>
                    <td data-label="Subject">${item.subject}</td>
                    <td data-label="Assignee">${item.assignee}</td>
                    <td data-label="Priority"><span class="badge ${item.priority}">${capitalize(item.priority)}</span></td>
                    <td data-label="Status"><span class="badge status-${item.status}">${statusLabel(item.status)}</span></td>
                    <td data-label="Created Date">${created}</td>
                    <td data-label="Due Date">${due}</td>
                    <td data-label="Action">⋯</td>
                </tr>`;
            })
            .join("\n");
    }

    const total = rows.length;
    const startCount = total ? start + 1 : 0;
    const endCount = Math.min(end, total);
    summaryRef.textContent = `Mostrando ${startCount}-${endCount} de ${total} asignaciones (dataset deduplicado).`;
    const maxPage = Math.ceil(total / state.pageSize) || 1;
    pageLabelRef.textContent = `Página ${state.page} de ${maxPage}`;
    prevBtn.disabled = state.page === 1;
    nextBtn.disabled = state.page >= maxPage;
}

function initials(name) {
    return name
        .split(" ")
        .map((word) => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
}

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function statusLabel(status) {
    switch (status) {
        case "open":
            return "Open";
        case "pending":
            return "Pending";
        case "progress":
            return "In Progress";
        case "resolved":
            return "Resolved";
        default:
            return status;
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("es-CO", { day: "2-digit", month: "short", year: "numeric" });
}

function checkPeriod(dateString, period) {
    if (period === "all") return true;
    const created = new Date(dateString);
    const today = new Date();
    const months = { "1m": 1, "6m": 6, "1y": 12 }[period];
    const threshold = new Date(today);
    threshold.setMonth(threshold.getMonth() - months);
    return created >= threshold;
}
