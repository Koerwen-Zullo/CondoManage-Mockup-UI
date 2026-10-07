const state = {
  residents: [
    {
      name: "Maria Santos",
      unit: "B-1203",
      email: "maria.santos@condo.com",
      status: "Active",
    },
    {
      name: "John Reyes",
      unit: "A-0802",
      email: "john.reyes@condo.com",
      status: "Active",
    },
    {
      name: "Ana Cruz",
      unit: "C-0501",
      email: "ana.cruz@condo.com",
      status: "Active",
    },
    {
      name: "Luis Navarro",
      unit: "A-1007",
      email: "luis.navarro@condo.com",
      status: "Active",
    },
  ],

  bookings: [
    {
      resident: "Maria Santos",
      unit: "B-1203",
      date: "Oct 3, 2026",
      status: "Confirmed",
      amount: "₱2,500",
    },
    {
      resident: "John Reyes",
      unit: "A-0802",
      date: "Oct 4, 2026",
      status: "Pending",
      amount: "₱1,500",
    },
    {
      resident: "Ana Cruz",
      unit: "C-0501",
      date: "Oct 5, 2026",
      status: "Confirmed",
      amount: "₱3,000",
    },
    {
      resident: "Luis Navarro",
      unit: "A-1007",
      date: "Oct 7, 2026",
      status: "Pending",
      amount: "₱1,200",
    },
  ],

  inventory: [
    {
      item: "Cleaning Supplies",
      qty: 15,
      status: "Low",
    },
    {
      item: "Towels",
      qty: 48,
      status: "Good",
    },
    {
      item: "Water Bottles",
      qty: 120,
      status: "Good",
    },
    {
      item: "Maintenance Kits",
      qty: 8,
      status: "Low",
    },
  ],
};

const app = document.getElementById("app");

const modal = new bootstrap.Modal(document.getElementById("actionModal"));

const modalTitle = document.getElementById("modalTitle");

const modalBody = document.getElementById("modalBody");

const modalFooter = document.getElementById("modalFooter");

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("show");
}

window.toggleSidebar = toggleSidebar;

function toast(message) {
  document.getElementById("toastText").textContent = message;

  bootstrap.Toast.getOrCreateInstance(document.getElementById("liveToast"), {
    delay: 2200,
  }).show();
}

function statusBadge(status) {
  const map = {
    Confirmed: "bg-success-subtle text-success",

    Active: "bg-success-subtle text-success",

    Pending: "bg-warning-subtle text-warning-emphasis",

    Cancelled: "bg-danger-subtle text-danger",

    Completed: "bg-secondary-subtle text-secondary",

    Good: "bg-success-subtle text-success",

    Low: "bg-warning-subtle text-warning-emphasis",
  };

  return `
    <span class="badge ${map[status] || "bg-light text-dark"} status-badge">
      ${status}
    </span>
  `;
}

function openAction(title, body, saveText = "Save", onSave = null) {
  modalTitle.textContent = title;
  modalBody.innerHTML = body;

  modalFooter.innerHTML = `
    <button
      type="button"
      class="btn btn-outline-secondary"
      data-bs-dismiss="modal"
    >
      Cancel
    </button>

    <button
      type="button"
      class="btn btn-dark"
      id="modalSave"
    >
      ${saveText}
    </button>
  `;

  document.getElementById("modalSave").onclick = () => {
    if (onSave) {
      onSave();
    } else {
      modal.hide();
    }
  };

  modal.show();
}

function renderDashboard() {
  document.getElementById("pageTitle").textContent = "Admin";

  app.innerHTML = `
    <div class="row g-4 mb-4">

      <div class="col-md-6 col-xl-3">
        <div class="dashboard-card kpi">

          <div class="kpi-label">
            TOTAL RESIDENTS
          </div>

          <div class="kpi-value">
            ${state.residents.length}
          </div>

          <div class="kpi-note">
            ↑ 12% vs. last month
          </div>

        </div>
      </div>

      <div class="col-md-6 col-xl-3">
        <div class="dashboard-card kpi">

          <div class="kpi-label">
            OCCUPIED UNITS
          </div>

          <div class="kpi-value">
            186 / 220
          </div>

          <div class="kpi-note">
            84.5% occupancy
          </div>

        </div>
      </div>

      <div class="col-md-6 col-xl-3">
        <div class="dashboard-card kpi">

          <div class="kpi-label">
            PENDING BOOKINGS
          </div>

          <div class="kpi-value">
            ${state.bookings.filter((x) => x.status === "Pending").length}
          </div>

          <div class="kpi-note">
            Requires attention
          </div>

        </div>
      </div>

      <div class="col-md-6 col-xl-3">
        <div class="dashboard-card kpi">

          <div class="kpi-label">
            MONTHLY REVENUE
          </div>

          <div class="kpi-value">
            ₱412,500
          </div>

          <div class="kpi-note">
            ↑ 18% vs. last month
          </div>

        </div>
      </div>

    </div>

    <div class="dashboard-card p-4 mb-4">

      <div class="row align-items-center">

        <div class="col-lg-8">

          <span class="badge text-bg-light border mb-2">
            Admin Overview
          </span>

          <h3 class="fw-bold">
            Manage your condominium in one place.
          </h3>

          <p class="text-secondary mb-3">
            Monitor residents, reservations,
            units, inventory, transactions and
            system activity from the administrator
            portal.
          </p>

          <button
            class="btn btn-dark px-4"
            onclick="openCreateBooking()"
          >
            + Create Booking
          </button>

        </div>

        <div class="col-lg-4 mt-4 mt-lg-0">

          <div class="border rounded-3 p-3">

            <div class="section-label mb-2">
              SYSTEM STATUS
            </div>

            <div class="stat-line d-flex justify-content-between">
              <span>Database</span>
              <span class="text-success fw-semibold">
                Healthy
              </span>
            </div>

            <div class="stat-line d-flex justify-content-between">
              <span>Payment Gateway</span>
              <span class="text-success fw-semibold">
                Healthy
              </span>
            </div>

            <div class="stat-line d-flex justify-content-between">
              <span>Notifications</span>
              <span class="text-success fw-semibold">
                Healthy
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>

    <div class="row g-4 mb-4">

      <div class="col-lg-7">

        <div class="dashboard-card p-4 h-100">

          <div class="d-flex justify-content-between align-items-start mb-4">

            <div>

              <small class="text-secondary">
                RECENT BOOKINGS
              </small>

              <h4 class="fw-bold mt-1 mb-0">
                Booking Activity
              </h4>

            </div>

            <button
              class="btn btn-link text-decoration-none p-0"
              onclick="navigate('bookings')"
            >
              View All
            </button>

          </div>

          ${state.bookings
            .slice(0, 4)
            .map(
              (b, i) => `
                  <div class="d-flex align-items-center border-bottom py-3">

                    <div class="flex-grow-1">

                      <h6 class="fw-bold mb-1">
                        ${b.resident}
                      </h6>

                      <small class="text-secondary">
                        ${b.unit} · ${b.date}
                      </small>

                    </div>

                    ${statusBadge(b.status)}

                    <button
                      class="btn btn-sm btn-light ms-3"
                      onclick="bookingDetails(${i})"
                    >
                      View
                    </button>

                  </div>
                `,
            )
            .join("")}

        </div>

      </div>

      <div class="col-lg-5">

        <div class="dashboard-card p-4 h-100">

          <small class="text-secondary">
            QUICK ACTIONS
          </small>

          <h4 class="fw-bold mt-1">
            Common Tasks
          </h4>

          <button
            class="quick-action"
            onclick="openAddResident()"
          >
            Add New Resident
            <span>→</span>
          </button>

          <button
            class="quick-action"
            onclick="openCreateBooking()"
          >
            Create Booking / Reservation
            <span>→</span>
          </button>

          <button
            class="quick-action"
            onclick="openAddInventory()"
          >
            Add Inventory Item
            <span>→</span>
          </button>

          <button
            class="quick-action"
            onclick="openTransaction()"
          >
            Record Transaction
            <span>→</span>
          </button>

          <button
            class="quick-action"
            onclick="navigate('reports')"
          >
            Generate Report
            <span>→</span>
          </button>

        </div>

      </div>

    </div>

    <div class="dashboard-card p-4">

      <div class="d-flex justify-content-between align-items-center mb-3">

        <div>

          <h4 class="fw-bold mb-1">
            Recent Audit Activity
          </h4>

          <p class="text-secondary mb-0 small">
            Latest administrative actions
          </p>

        </div>

        <button
          class="btn btn-link text-decoration-none p-0"
          onclick="navigate('audit')"
        >
          View All
        </button>

      </div>

      <div class="table-responsive">

        <table class="table mb-0">

          <thead>

            <tr>
              <th>Action</th>
              <th>User</th>
              <th>Time</th>
              <th>Details</th>
            </tr>

          </thead>

          <tbody>

            <tr>
              <td class="fw-semibold">
                New resident registered
              </td>
              <td>Admin</td>
              <td>2h ago</td>
              <td>
                Maria Santos · B-1203
              </td>
            </tr>

            <tr>
              <td class="fw-semibold">
                Booking created
              </td>
              <td>Admin</td>
              <td>4h ago</td>
              <td>A-0802</td>
            </tr>

            <tr>
              <td class="fw-semibold">
                Inventory updated
              </td>
              <td>Staff</td>
              <td>5h ago</td>
              <td>Cleaning Supplies</td>
            </tr>

            <tr>
              <td class="fw-semibold">
                Payment received
              </td>
              <td>Admin</td>
              <td>6h ago</td>
              <td>₱2,500</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  `;
}

function navigate(page) {
  document.querySelectorAll(".sidebar-nav .nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.page === page);
  });

  document.getElementById("sidebar").classList.remove("show");

  if (page === "dashboard") {
    renderDashboard();
  } else if (page === "reports") {
    reportsPage();
  } else if (page === "settings") {
    settingsPage();
  } else {
    tablePage(page);
  }
}

function tablePage(page) {
  const data = {
    residents: {
      title: "Residents / Members",
      add: "Add Resident",
      headers: ["Name", "Unit", "Email", "Status"],
      rows: state.residents.map((x) => [
        x.name,
        x.unit,
        x.email,
        statusBadge(x.status),
      ]),
    },

    units: {
      title: "Rooms / Units",
      add: "Add Unit",
      headers: ["Unit", "Type", "Resident", "Status"],
      rows: [
        ["A-0802", "Studio", "John Reyes", statusBadge("Active")],
        ["B-1203", "2 Bedroom", "Maria Santos", statusBadge("Active")],
        ["C-0501", "1 Bedroom", "Ana Cruz", statusBadge("Active")],
        ["D-0304", "Studio", "—", statusBadge("Good")],
      ],
    },

    bookings: {
      title: "Bookings / Reservations",
      add: "Create Booking",
      headers: ["Resident", "Unit", "Date", "Status", "Amount", ""],
      rows: state.bookings.map((x, i) => [
        x.resident,
        x.unit,
        x.date,
        statusBadge(x.status),
        x.amount,
        `
          <button
            class="btn btn-sm btn-light"
            onclick="bookingDetails(${i})"
          >
            View
          </button>
          `,
      ]),
    },

    inventory: {
      title: "Inventory",
      add: "Add Inventory",
      headers: ["Item", "Quantity", "Status"],
      rows: state.inventory.map((x) => [x.item, x.qty, statusBadge(x.status)]),
    },

    staff: {
      title: "Staff Management",
      add: "Add Staff",
      headers: ["Name", "Role", "Email", "Status"],
      rows: [
        [
          "Admin",
          "Administrator",
          "admin@condomanage.com",
          statusBadge("Active"),
        ],
        [
          "Juan Dela Cruz",
          "Staff",
          "juan@condomanage.com",
          statusBadge("Active"),
        ],
        ["Sofia Lim", "Staff", "sofia@condomanage.com", statusBadge("Active")],
      ],
    },

    transactions: {
      title: "Transactions",
      add: "Record Transaction",
      headers: ["Reference", "Description", "Date", "Amount", "Status"],
      rows: [
        [
          "TX-1043",
          "Booking Payment",
          "Oct 2, 2026",
          "₱2,500",
          statusBadge("Confirmed"),
        ],
        [
          "TX-1042",
          "Unit Reservation",
          "Oct 1, 2026",
          "₱1,500",
          statusBadge("Confirmed"),
        ],
        [
          "TX-1041",
          "Amenity Booking",
          "Sep 30, 2026",
          "₱3,000",
          statusBadge("Confirmed"),
        ],
      ],
    },

    audit: {
      title: "Audit Log",
      add: "Export Log",
      headers: ["Action", "User", "Time", "Details"],
      rows: [
        ["New resident registered", "Admin", "2h ago", "Maria Santos"],
        ["Booking created", "Admin", "4h ago", "A-0802"],
        ["Inventory updated", "Staff", "5h ago", "Cleaning Supplies"],
        ["Payment received", "Admin", "6h ago", "₱2,500"],
      ],
    },
  }[page];

  document.getElementById("pageTitle").textContent = data.title;

  app.innerHTML = `
    <div class="dashboard-card p-4">

      <div class="page-toolbar">

        <div>
          <p class="text-secondary mb-0 small">
            Manage and review
            ${data.title.toLowerCase()}.
          </p>
        </div>

        <div class="d-flex gap-2">

          <input
            id="tableSearch"
            class="form-control search-box"
            placeholder="Search..."
          >

          <button
            class="btn btn-dark"
            id="pageAction"
          >
            ${data.add}
          </button>

        </div>

      </div>

      <div class="table-responsive">

        <table
          class="table mb-0"
          id="dataTable"
        >

          <thead>

            <tr>

              ${data.headers.map((h) => `<th>${h}</th>`).join("")}

            </tr>

          </thead>

          <tbody>

            ${data.rows
              .map(
                (row) => `
                    <tr>
                      ${row.map((x) => `<td>${x}</td>`).join("")}
                    </tr>
                  `,
              )
              .join("")}

          </tbody>

        </table>

      </div>

    </div>
  `;

  document.getElementById("pageAction").onclick = () => {
    if (page === "residents") {
      openAddResident();
    } else if (page === "bookings") {
      openCreateBooking();
    } else if (page === "inventory") {
      openAddInventory();
    } else if (page === "transactions") {
      openTransaction();
    } else if (page === "staff") {
      openStaff();
    } else if (page === "audit") {
      toast("Audit log exported.");
    } else {
      toast("Unit form opened.");
    }
  };

  document.getElementById("tableSearch").oninput = (e) => {
    const q = e.target.value.toLowerCase();

    document.querySelectorAll("#dataTable tbody tr").forEach((row) => {
      row.style.display = row.innerText.toLowerCase().includes(q) ? "" : "none";
    });
  };
}

function openAddResident() {
  openAction(
    "Add New Resident",

    `
      <div class="mb-3">

        <label class="form-label small fw-semibold">
          Full Name
        </label>

        <input
          id="fName"
          class="form-control"
          placeholder="e.g. Juan Dela Cruz"
        >

      </div>

      <div class="mb-3">

        <label class="form-label small fw-semibold">
          Unit
        </label>

        <input
          id="fUnit"
          class="form-control"
          placeholder="e.g. A-1001"
        >

      </div>

      <div>

        <label class="form-label small fw-semibold">
          Email
        </label>

        <input
          id="fEmail"
          class="form-control"
          type="email"
          placeholder="resident@email.com"
        >

      </div>
    `,

    "Save Resident",

    () => {
      const name = document.getElementById("fName").value.trim();

      const unit = document.getElementById("fUnit").value.trim();

      const email = document.getElementById("fEmail").value.trim();

      if (!name || !unit || !email) {
        toast("Please complete all fields.");

        return;
      }

      state.residents.push({
        name,
        unit,
        email,
        status: "Active",
      });

      modal.hide();

      toast("Resident added successfully.");

      navigate("residents");
    },
  );
}

function openCreateBooking() {
  openAction(
    "Create Booking / Reservation",

    `
      <div class="mb-3">

        <label class="form-label small fw-semibold">
          Resident
        </label>

        <input
          id="bResident"
          class="form-control"
        >

      </div>

      <div class="mb-3">

        <label class="form-label small fw-semibold">
          Unit
        </label>

        <input
          id="bUnit"
          class="form-control"
          placeholder="A-1001"
        >

      </div>

      <div class="mb-3">

        <label class="form-label small fw-semibold">
          Booking Date
        </label>

        <input
          id="bDate"
          class="form-control"
          type="date"
        >

      </div>

      <div>

        <label class="form-label small fw-semibold">
          Amount
        </label>

        <input
          id="bAmount"
          class="form-control"
          placeholder="₱0"
        >

      </div>
    `,

    "Create Booking",

    () => {
      const resident = document.getElementById("bResident").value.trim();

      const unit = document.getElementById("bUnit").value.trim();

      const date = document.getElementById("bDate").value;

      const amount = document.getElementById("bAmount").value.trim();

      if (!resident || !unit || !date) {
        toast("Please complete the booking.");

        return;
      }

      state.bookings.unshift({
        resident,
        unit,
        date: new Date(date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        status: "Pending",
        amount: amount || "₱0",
      });

      modal.hide();

      toast("Booking created successfully.");

      navigate("bookings");
    },
  );
}

function openAddInventory() {
  openAction(
    "Add Inventory Item",

    `
      <div class="mb-3">

        <label class="form-label small fw-semibold">
          Item Name
        </label>

        <input
          id="iName"
          class="form-control"
        >

      </div>

      <div>

        <label class="form-label small fw-semibold">
          Quantity
        </label>

        <input
          id="iQty"
          class="form-control"
          type="number"
          min="1"
        >

      </div>
    `,

    "Add Item",

    () => {
      const name = document.getElementById("iName").value.trim();

      const qty = document.getElementById("iQty").value;

      if (!name || !qty) {
        toast("Please complete all fields.");

        return;
      }

      state.inventory.push({
        item: name,
        qty: qty,
        status: "Good",
      });

      modal.hide();

      toast("Inventory item added.");

      navigate("inventory");
    },
  );
}

function openTransaction() {
  openAction(
    "Record Transaction",

    `
      <div class="mb-3">

        <label class="form-label small fw-semibold">
          Description
        </label>

        <input
          id="tDesc"
          class="form-control"
        >

      </div>

      <div>

        <label class="form-label small fw-semibold">
          Amount
        </label>

        <input
          id="tAmount"
          class="form-control"
          placeholder="₱0"
        >

      </div>
    `,

    "Record Transaction",

    () => {
      const description = document.getElementById("tDesc").value.trim();

      const amount = document.getElementById("tAmount").value.trim();

      if (!description || !amount) {
        toast("Please complete all fields.");

        return;
      }

      modal.hide();

      toast("Transaction recorded successfully.");

      navigate("transactions");
    },
  );
}

function openStaff() {
  openAction(
    "Add Staff Account",

    `
      <div class="mb-3">

        <label class="form-label small fw-semibold">
          Full Name
        </label>

        <input
          id="sName"
          class="form-control"
        >

      </div>

      <div class="mb-3">

        <label class="form-label small fw-semibold">
          Role
        </label>

        <select
          id="sRole"
          class="form-select"
        >

          <option>
            Staff
          </option>

          <option>
            Administrator
          </option>

        </select>

      </div>

      <div>

        <label class="form-label small fw-semibold">
          Email
        </label>

        <input
          id="sEmail"
          class="form-control"
          type="email"
        >

      </div>
    `,

    "Save Staff",

    () => {
      const name = document.getElementById("sName").value.trim();

      const email = document.getElementById("sEmail").value.trim();

      if (!name || !email) {
        toast("Please complete all fields.");

        return;
      }

      modal.hide();

      toast("Staff account added successfully.");

      navigate("staff");
    },
  );
}

function bookingDetails(i) {
  const b = state.bookings[i];

  openAction(
    "Booking Details",

    `
      <div class="row g-3">

        <div class="col-6">

          <small class="text-secondary">
            Resident
          </small>

          <div class="fw-semibold">
            ${b.resident}
          </div>

        </div>

        <div class="col-6">

          <small class="text-secondary">
            Unit
          </small>

          <div class="fw-semibold">
            ${b.unit}
          </div>

        </div>

        <div class="col-6">

          <small class="text-secondary">
            Date
          </small>

          <div class="fw-semibold">
            ${b.date}
          </div>

        </div>

        <div class="col-6">

          <small class="text-secondary">
            Amount
          </small>

          <div class="fw-semibold">
            ${b.amount}
          </div>

        </div>

        <div class="col-12">

          <small class="text-secondary">
            Status
          </small>

          <div>
            ${statusBadge(b.status)}
          </div>

        </div>

      </div>
    `,

    b.status === "Pending" ? "Confirm Booking" : "Close",

    () => {
      if (b.status === "Pending") {
        b.status = "Confirmed";

        toast("Booking confirmed.");
      }

      modal.hide();

      navigate("bookings");
    },
  );
}

function reportsPage() {
  document.getElementById("pageTitle").textContent = "Reports";

  app.innerHTML = `
    <div class="row g-4">

      <div class="col-md-4">

        <div class="dashboard-card p-4">

          <small class="section-label">
            MONTHLY REVENUE
          </small>

          <div class="report-number mt-2">
            ₱412,500
          </div>

          <p class="text-secondary small">
            ↑ 18% from last month
          </p>

          <button
            class="btn btn-dark btn-sm"
            onclick="toast('Financial report generated.')"
          >
            Generate
          </button>

        </div>

      </div>

      <div class="col-md-4">

        <div class="dashboard-card p-4">

          <small class="section-label">
            OCCUPANCY
          </small>

          <div class="report-number mt-2">
            84.5%
          </div>

          <p class="text-secondary small">
            186 of 220 units occupied
          </p>

          <button
            class="btn btn-dark btn-sm"
            onclick="toast('Occupancy report generated.')"
          >
            Generate
          </button>

        </div>

      </div>

      <div class="col-md-4">

        <div class="dashboard-card p-4">

          <small class="section-label">
            BOOKINGS
          </small>

          <div class="report-number mt-2">
            ${state.bookings.length}
          </div>

          <p class="text-secondary small">
            Recent booking records
          </p>

          <button
            class="btn btn-dark btn-sm"
            onclick="toast('Booking report generated.')"
          >
            Generate
          </button>

        </div>

      </div>

    </div>
  `;
}

function settingsPage() {
  document.getElementById("pageTitle").textContent = "Settings";

  app.innerHTML = `
    <div class="dashboard-card p-4">

      <h4 class="fw-bold">
        System Settings
      </h4>

      <p class="text-secondary">
        Configure basic condominium
        management preferences.
      </p>

      <div class="row g-3 mt-2">

        <div class="col-md-6">

          <label class="form-label small fw-semibold">
            Condominium Name
          </label>

          <input
            id="condoName"
            class="form-control"
            value="CondoManage Residences"
          >

        </div>

        <div class="col-md-6">

          <label class="form-label small fw-semibold">
            Administrator Email
          </label>

          <input
            class="form-control"
            value="admin@condomanage.com"
          >

        </div>

        <div class="col-md-6">

          <label class="form-label small fw-semibold">
            Currency
          </label>

          <select class="form-select">

            <option>
              PHP — Philippine Peso
            </option>

          </select>

        </div>

        <div class="col-md-6">

          <label class="form-label small fw-semibold">
            Timezone
          </label>

          <select class="form-select">

            <option>
              Asia/Manila (UTC+8)
            </option>

          </select>

        </div>

      </div>

      <button
        class="btn btn-dark mt-4"
        onclick="toast('Settings saved successfully.')"
      >
        Save Changes
      </button>

    </div>
  `;
}

document.querySelectorAll(".sidebar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    navigate(link.dataset.page);
  });
});

document.getElementById("headerAction").onclick = openCreateBooking;

document.getElementById("notificationButton").onclick = () => {
  document.getElementById("notificationCount").textContent = "0";

  toast("Notifications marked as read.");
};

document.getElementById("profileMenuButton").onclick = () => {
  document.getElementById("profileMenuBubble").classList.toggle("show");
};

document.getElementById("profileSettings").onclick = () => {
  document.getElementById("profileMenuBubble").classList.remove("show");

  navigate("settings");
};

document.getElementById("logout").onclick = () => {
  if (confirm("Are you sure you want to log out?")) {
    sessionStorage.removeItem("condomanage_logged_in");

    window.location.replace("/index.html");
  }
};

renderDashboard();
