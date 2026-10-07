const ROLES = {
  desk: {
    name: "Front desk",
    user: "Mika Santos",
    p: {
      booking_view: 1,
      booking_manage: 1,
      room_view: 1,
      room_set: 1,
      member_view: 1,
      member_edit: 1,
      inv_view: 1,
      ledger_view: 1,
      ledger_add: 1,
    },
  },

  sup: {
    name: "Supervisor",
    user: "Ramon Cruz",
    p: {
      booking_view: 1,
      booking_manage: 1,
      booking_cancel: 1,
      room_view: 1,
      room_set: 1,
      member_view: 1,
      member_edit: 1,
      inv_view: 1,
      inv_edit: 1,
      ledger_view: 1,
      ledger_add: 1,
      ledger_void: 1,
    },
  },
};

// [service, permission key, label]
const PERMS = [
  ["Reservation Lifecycle", "booking_view", "View reservations"],
  ["Reservation Lifecycle", "booking_manage", "Approve, check in, check out"],
  ["Reservation Lifecycle", "booking_cancel", "Cancel confirmed bookings"],

  ["Facility & Environmental Status", "room_view", "View room status"],
  ["Facility & Environmental Status", "room_set", "Change room status"],

  ["Client Account & Relationship", "member_view", "View members"],
  ["Client Account & Relationship", "member_edit", "Add and edit members"],

  ["Inventory & Asset Management", "inv_view", "View inventory"],
  ["Inventory & Asset Management", "inv_edit", "Adjust stock"],

  ["Financial Transaction & Ledger", "ledger_view", "View ledger"],
  ["Financial Transaction & Ledger", "ledger_add", "Record payments"],
  ["Financial Transaction & Ledger", "ledger_void", "Void or refund payments"],
];

// [url hash, sidebar label, permission needed to open it]
const PAGES = [
  ["dashboard", "Dashboard", ""],
  ["bookings", "Managing booking", "booking_view"],
  ["rooms", "Room status", "room_view"],
  ["members", "Members list", "member_view"],
  ["inventory", "Inventory & assets", "inv_view"],
  ["ledger", "Payments ledger", "ledger_view"],
  ["access", "My access", ""],
];

// Hardcoded Supervisor for now.
// Authentication is handled separately.
const role = ROLES.sup;

// True if the role has this permission.
const can = (p) => !p || !!role.p[p];

/* ============================================================
   MOCK DATA
   ============================================================ */

let bookings = [
  {
    id: "B-1041",
    guest: "Lia Fernandez",
    room: "304",
    in: "2026-10-03",
    out: "2026-10-06",
    pay: "GCash",
    st: "Checked-in",
  },
  {
    id: "B-1042",
    guest: "Paolo Reyes",
    room: "210",
    in: "2026-10-05",
    out: "2026-10-07",
    pay: "Bank transfer",
    st: "Pending",
  },
  {
    id: "B-1043",
    guest: "Ana Villanueva",
    room: "512",
    in: "2026-10-08",
    out: "2026-10-12",
    pay: "Cash",
    st: "Confirmed",
  },
  {
    id: "B-1044",
    guest: "Marco Dizon",
    room: "101",
    in: "2026-10-04",
    out: "2026-10-05",
    pay: "GCash",
    st: "Pending",
  },
  {
    id: "B-1045",
    guest: "Kyla Ramos",
    room: "210",
    in: "2026-09-28",
    out: "2026-10-01",
    pay: "Cash",
    st: "Checked-out",
  },
];

let rooms = [
  ["101", "Studio", "Available"],
  ["102", "Studio", "Cleaning"],
  ["210", "1BR", "Reserved"],
  ["211", "1BR", "Available"],
  ["304", "1BR", "Occupied"],
  ["305", "2BR", "Maintenance"],
  ["512", "2BR", "Reserved"],
  ["513", "2BR", "Available"],
].map((r) => ({
  no: r[0],
  type: r[1],
  st: r[2],
}));

let members = [
  {
    name: "Lia Fernandez",
    email: "lia.f@mail.test",
    phone: "0917 555 0142",
    stays: 4,
  },
  {
    name: "Paolo Reyes",
    email: "paolo.r@mail.test",
    phone: "0918 555 0177",
    stays: 1,
  },
  {
    name: "Ana Villanueva",
    email: "ana.v@mail.test",
    phone: "0927 555 0108",
    stays: 7,
  },
  {
    name: "Marco Dizon",
    email: "marco.d@mail.test",
    phone: "0935 555 0190",
    stays: 2,
  },
];

let inv = [
  { item: "Bath towels", qty: 48, min: 30 },
  { item: "Bed linen sets", qty: 22, min: 20 },
  { item: "Key cards", qty: 9, min: 15 },
  { item: "Toiletry kits", qty: 60, min: 40 },
  { item: "Air purifier filters", qty: 3, min: 4 },
];

let ledger = [
  {
    id: "T-501",
    ref: "B-1041",
    amt: 5400,
    m: "GCash",
    st: "Paid",
    d: "2026-10-03",
  },
  {
    id: "T-502",
    ref: "B-1043",
    amt: 9600,
    m: "Cash",
    st: "Paid",
    d: "2026-10-01",
  },
  {
    id: "T-503",
    ref: "B-1045",
    amt: 3200,
    m: "Cash",
    st: "Paid",
    d: "2026-09-28",
  },
];

let filter = "All";
let q = "";
let clocked = false;
let seq = 1046;

/* ============================================================
   HELPERS
   ============================================================ */

const $ = (s) => document.querySelector(s);

const slug = (s) => s.replace(" ", "-");

const tag = (s) => `<span class="tag ${slug(s)}">${s}</span>`;

const peso = (n) => "₱" + n.toLocaleString();

function toast(m) {
  const t = $("#toast");

  if (!t) return;

  t.textContent = m;
  t.className = "";

  clearTimeout(t.h);

  t.h = setTimeout(() => (t.className = "off"), 2400);
}

// Opens a popup form.
function modal(title, html, onOk, okText = "Save") {
  const d = document.createElement("div");

  d.className = "scrim";

  d.innerHTML = /* HTML */ `
    <form class="modal">
      <h3>${title}</h3>

      ${html}

      <div class="end">
        <button type="button" class="btn ghost" data-x>Cancel</button>

        <button class="btn">${okText}</button>
      </div>
    </form>
  `;

  document.body.appendChild(d);

  const f = d.querySelector("form");

  d.querySelector("[data-x]").onclick = () => d.remove();

  f.onsubmit = (e) => {
    e.preventDefault();

    const r = onOk(Object.fromEntries(new FormData(f)));

    if (r !== false) {
      d.remove();
    }
  };

  const first = f.querySelector("input,select");

  if (first) {
    first.focus();
  }
}

// True if the room already has an active booking
// that overlaps these dates.
const overlap = (room, a, b, skip) =>
  bookings.some(
    (x) =>
      x.room === room &&
      x.id !== skip &&
      !["Cancelled", "Rejected", "Checked-out"].includes(x.st) &&
      a < x.out &&
      b > x.in,
  );

/* ============================================================
   NAV / ROUTING
   ============================================================ */

function buildNav() {
  $("#nav").innerHTML = PAGES.map(
    ([k, l, p]) =>
      `
      <a
        href="#${k}"
        data-k="${k}"
        class="${can(p) ? "" : "lock"}"
      >
        ${l}
        ${can(p) ? "" : "<small>No access</small>"}
      </a>
      `,
  ).join("");
}

function route() {
  const k = location.hash.slice(1) || "dashboard";

  const pg = PAGES.find((p) => p[0] === k) || PAGES[0];

  document
    .querySelectorAll("nav a")
    .forEach((a) => a.classList.toggle("on", a.dataset.k === pg[0]));

  const v = $("#view");

  if (!v) return;

  if (!can(pg[2])) {
    v.innerHTML = /* HTML */ `
      <div class="panel empty">
        <h3>You don't have access to ${pg[1].toLowerCase()}</h3>

        <p>
          Your ${role.name.toLowerCase()} role can't open this page. Ask a
          supervisor or admin to update your access.
        </p>

        <a
          class="btn"
          href="#bookings"
          style="
            text-decoration:none;
            display:inline-block
          "
        >
          Back to bookings
        </a>
      </div>
    `;

    return;
  }

  views[pg[0]](v);
}

window.addEventListener("hashchange", route);

/* ============================================================
   VIEWS
   ============================================================ */

const views = {
  dashboard(v) {
    const pending = bookings.filter((b) => b.st === "Pending");

    const n = (s) => rooms.filter((r) => r.st === s).length;

    const occ = Math.round((n("Occupied") / rooms.length) * 100);

    const ok = can("booking_manage");

    v.innerHTML = /* HTML */ `
      <div class="head">
        <div>
          <p>Welcome back,</p>
          <h2>${role.user}</h2>
        </div>

        <button class="btn" id="nb" ${ok ? "" : "disabled"}>
          + New Booking
        </button>
      </div>

      <div class="card">
        <span class="pill"> Quick Booking </span>

        <h3>Guest at the desk?</h3>

        <p>
          Create a booking in seconds. Overlapping dates are blocked
          automatically.
        </p>

        <button class="btn" id="nb2" ${ok ? "" : "disabled"}>
          + New Booking
        </button>
      </div>

      <div class="two">
        <div class="card">
          <span class="lab"> Needs approval </span>

          <h3>
            ${pending.length} pending
            ${pending.length === 1 ? "request" : "requests"}
          </h3>

          <p>Check the payment, then approve the booking.</p>

          ${pending
            .map(
              (b) => `
                  <div class="li">

                    <div>
                      <b>${b.guest}</b>

                      <span>
                        Room ${b.room}
                        · ${b.in}
                        to ${b.out}
                        · ${b.pay}
                      </span>
                    </div>

                    ${
                      ok
                        ? `
                          <button
                            class="btn sm"
                            data-id="${b.id}"
                            data-a="Confirmed"
                          >
                            Approve
                          </button>
                        `
                        : ""
                    }

                  </div>
                `,
            )
            .join("")}
          ${pending.length === 0
            ? `
                <div class="li">
                  <span>
                    All caught up.
                    No requests are waiting.
                  </span>
                </div>
              `
            : ""}

          <div style="margin-top:14px">
            <a class="btn ghost" href="#bookings"> Open Managing Booking </a>
          </div>
        </div>

        <div class="card">
          <span class="lab"> Room overview </span>

          <h3>${occ}% occupied</h3>

          <div class="meter">
            <i style="width:${occ}%"></i>
          </div>

          <p>
            ${n("Available")} available · ${n("Reserved")} reserved ·
            ${n("Cleaning")} cleaning · ${n("Maintenance")} in maintenance
          </p>

          <a class="btn ghost" href="#rooms"> View Room Status </a>
        </div>
      </div>
    `;

    $("#nb").onclick = $("#nb2").onclick = newBooking;

    v.querySelectorAll("[data-a]").forEach(
      (b) => (b.onclick = () => step(b.dataset.id, b.dataset.a)),
    );
  },

  bookings(v) {
    const rows = bookings.filter(
      (b) =>
        (filter === "All" || b.st === filter) &&
        (b.guest + b.id + b.room).toLowerCase().includes(q),
    );

    const count = (s) => bookings.filter((b) => b.st === s).length;

    v.innerHTML = /* HTML */ `
      <div class="head">
        <div>
          <h2>Managing booking</h2>

          <p>
            Review requests, confirm payment and move guests through their stay.
          </p>
        </div>

        <button class="btn" id="nb" ${can("booking_manage") ? "" : "disabled"}>
          New booking
        </button>
      </div>

      <div class="stats">
        <div class="stat">
          <b> ${count("Pending")} </b>
          <span> Waiting for approval </span>
        </div>

        <div class="stat">
          <b> ${count("Confirmed")} </b>
          <span> Confirmed </span>
        </div>

        <div class="stat">
          <b> ${count("Checked-in")} </b>
          <span> Guests in house </span>
        </div>
      </div>

      <div class="panel">
        <div class="bar">
          <input
            id="s"
            placeholder="
              Search guest, booking or room
            "
            value="${q}"
          />

          ${[
            "All",
            "Pending",
            "Confirmed",
            "Checked-in",
            "Checked-out",
            "Cancelled",
          ]
            .map(
              (f) => `
                  <button
                    class="chip ${f === filter ? "on" : ""}"
                    data-f="${f}"
                  >
                    ${f}
                  </button>
                `,
            )
            .join("")}
        </div>

        <div class="tw">
          <table>
            <tr>
              <th>Booking</th>
              <th>Guest</th>
              <th>Room</th>
              <th>Stay</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>

            ${rows
              .map(
                (b) => `
                    <tr>

                      <td>
                        ${b.id}
                      </td>

                      <td>
                        ${b.guest}
                      </td>

                      <td>
                        ${b.room}
                      </td>

                      <td>
                        ${b.in}
                        to
                        ${b.out}
                      </td>

                      <td>
                        ${b.pay}
                      </td>

                      <td>
                        ${tag(b.st)}
                      </td>

                      <td class="act">
                        ${acts(b)}
                      </td>

                    </tr>
                  `,
              )
              .join("")}
            ${rows.length === 0
              ? `
                  <tr>
                    <td
                      colspan="7"
                      class="empty"
                    >
                      No bookings match.
                      Clear the search or
                      pick another status.
                    </td>
                  </tr>
                `
              : ""}
          </table>
        </div>
      </div>
    `;

    $("#s").oninput = (e) => {
      q = e.target.value.toLowerCase();

      views.bookings(v);

      const input = $("#s");

      input.focus();

      input.setSelectionRange(q.length, q.length);
    };

    v.querySelectorAll("[data-f]").forEach(
      (b) =>
        (b.onclick = () => {
          filter = b.dataset.f;
          views.bookings(v);
        }),
    );

    v.querySelectorAll("[data-a]").forEach(
      (b) => (b.onclick = () => step(b.dataset.id, b.dataset.a)),
    );

    $("#nb").onclick = newBooking;
  },

  rooms(v) {
    const n = (s) => rooms.filter((r) => r.st === s).length;

    v.innerHTML = /* HTML */ `
      <div class="head">
        <div>
          <h2>Room status</h2>

          <p>See which rooms are ready, occupied or out of service.</p>
        </div>
      </div>

      <div class="stats">
        ${["Available", "Reserved", "Occupied", "Cleaning", "Maintenance"]
          .map(
            (s) => `
                <div class="stat">
                  <b>${n(s)}</b>
                  <span>${s}</span>
                </div>
              `,
          )
          .join("")}
      </div>

      <div class="panel">
        <div class="grid">
          ${rooms
            .map(
              (r) => `
                  <div
                    class="room ${r.st}"
                  >

                    <b>
                      ${r.no}
                    </b>

                    <span class="m">
                      ${r.type}
                    </span>

                    ${tag(r.st)}

                    <select
                      data-r="${r.no}"
                      ${can("room_set") ? "" : "disabled"}
                      aria-label="
                        Status of room ${r.no}
                      "
                    >

                      ${[
                        "Available",
                        "Reserved",
                        "Occupied",
                        "Cleaning",
                        "Maintenance",
                      ]
                        .map(
                          (s) => `
                              <option
                                ${s === r.st ? "selected" : ""}
                              >
                                ${s}
                              </option>
                            `,
                        )
                        .join("")}

                    </select>

                  </div>
                `,
            )
            .join("")}
        </div>
      </div>
    `;

    v.querySelectorAll("[data-r]").forEach(
      (select) =>
        (select.onchange = () => {
          const room = rooms.find((r) => r.no === select.dataset.r);

          room.st = select.value;

          toast(
            `Room ${select.dataset.r} is now ${select.value.toLowerCase()}`,
          );

          views.rooms(v);
        }),
    );
  },

  members(v) {
    const rows = members.filter((m) =>
      (m.name + m.email).toLowerCase().includes(q),
    );

    v.innerHTML = /* HTML */ `
      <div class="head">
        <div>
          <h2>Members list</h2>

          <p>Guest profiles and booking history.</p>
        </div>

        <button class="btn" id="am" ${can("member_edit") ? "" : "disabled"}>
          Add member
        </button>
      </div>

      <div class="panel">
        <div class="bar">
          <input
            id="s"
            placeholder="
              Search name or email
            "
            value="${q}"
          />
        </div>

        <div class="tw">
          <table>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Stays</th>
              <th></th>
            </tr>

            ${rows
              .map(
                (m) => `
                    <tr>

                      <td>
                        ${m.name}
                      </td>

                      <td>
                        ${m.email}
                      </td>

                      <td>
                        ${m.phone}
                      </td>

                      <td>
                        ${m.stays}
                      </td>

                      <td>
                        <button
                          class="btn ghost sm"
                          data-m="${m.name}"
                        >
                          View history
                        </button>
                      </td>

                    </tr>
                  `,
              )
              .join("")}
            ${rows.length === 0
              ? `
                  <tr>
                    <td
                      colspan="5"
                      class="empty"
                    >
                      No members found.
                      Try another name or
                      add a new member.
                    </td>
                  </tr>
                `
              : ""}
          </table>
        </div>
      </div>
    `;

    $("#s").oninput = (e) => {
      q = e.target.value.toLowerCase();

      views.members(v);

      const input = $("#s");

      input.focus();

      input.setSelectionRange(q.length, q.length);
    };

    v.querySelectorAll("[data-m]").forEach(
      (b) =>
        (b.onclick = () => {
          const history = bookings.filter((x) => x.guest === b.dataset.m);

          modal(
            b.dataset.m,

            history.length
              ? `
                <table
                  style="min-width:0"
                >
                  ${history
                    .map(
                      (x) => `
                        <tr>
                          <td>
                            ${x.id}
                          </td>

                          <td>
                            Room ${x.room}
                          </td>

                          <td>
                            ${tag(x.st)}
                          </td>
                        </tr>
                      `,
                    )
                    .join("")}
                </table>
              `
              : `
                <p>
                  No bookings yet
                  for this member.
                </p>
              `,

            () => {},

            "Close",
          );
        }),
    );

    $("#am").onclick = () =>
      modal(
        "Add member",

        `
          <label>
            Full name
            <input
              name="name"
              required
            >
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              required
            >
          </label>

          <label>
            Phone
            <input
              name="phone"
              required
            >
          </label>
        `,

        (d) => {
          members.unshift({
            ...d,
            stays: 0,
          });

          toast("Member added");

          q = "";

          views.members(v);
        },
      );
  },

  inventory(v) {
    const ed = can("inv_edit");

    v.innerHTML = /* HTML */ `
      <div class="head">
        <div>
          <h2>Inventory & assets</h2>

          <p>
            ${ed
              ? "Adjust stock as items are used or restocked."
              : "View only. Supervisors can adjust stock."}
          </p>
        </div>
      </div>

      <div class="panel tw">
        <table>
          <tr>
            <th>Item</th>
            <th>In stock</th>
            <th>Minimum</th>
            <th>Level</th>
          </tr>

          ${inv
            .map(
              (x, i) => `
                  <tr>

                    <td>
                      ${x.item}
                    </td>

                    <td>

                      <div class="qty">

                        <button
                          class="btn ghost sm"
                          data-i="${i}"
                          data-d="-1"
                          ${ed ? "" : "disabled"}
                        >
                          −
                        </button>

                        <b>
                          ${x.qty}
                        </b>

                        <button
                          class="btn ghost sm"
                          data-i="${i}"
                          data-d="1"
                          ${ed ? "" : "disabled"}
                        >
                          +
                        </button>

                      </div>

                    </td>

                    <td>
                      ${x.min}
                    </td>

                    <td>
                      ${tag(x.qty < x.min ? "Low" : "Available")}
                    </td>

                  </tr>
                `,
            )
            .join("")}
        </table>
      </div>
    `;

    v.querySelectorAll("[data-d]").forEach(
      (button) =>
        (button.onclick = () => {
          const item = inv[button.dataset.i];

          item.qty = Math.max(0, item.qty + +button.dataset.d);

          views.inventory(v);
        }),
    );
  },

  ledger(v) {
    const total = ledger
      .filter((l) => l.st === "Paid")
      .reduce((a, l) => a + l.amt, 0);

    v.innerHTML = /* HTML */ `
      <div class="head">
        <div>
          <h2>Payments ledger</h2>

          <p>
            Record GCash, bank transfer and cash payments against a booking.
          </p>
        </div>

        <button class="btn" id="rp" ${can("ledger_add") ? "" : "disabled"}>
          Record payment
        </button>
      </div>

      <div class="stats">
        <div class="stat">
          <b> ${peso(total)} </b>
          <span> Collected </span>
        </div>

        <div class="stat">
          <b> ${ledger.length} </b>
          <span> Transactions </span>
        </div>
      </div>

      <div class="panel tw">
        <table>
          <tr>
            <th>Transaction</th>
            <th>Booking</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Date</th>
            <th>Status</th>
            <th></th>
          </tr>

          ${ledger
            .map(
              (l, i) => `
                  <tr>

                    <td>
                      ${l.id}
                    </td>

                    <td>
                      ${l.ref}
                    </td>

                    <td>
                      ${peso(l.amt)}
                    </td>

                    <td>
                      ${l.m}
                    </td>

                    <td>
                      ${l.d}
                    </td>

                    <td>
                      ${tag(l.st)}
                    </td>

                    <td>

                      ${
                        l.st === "Paid"
                          ? `
                            <button
                              class="btn ghost sm"
                              data-v="${i}"
                              ${
                                can("ledger_void")
                                  ? ""
                                  : 'disabled title="Supervisor only"'
                              }
                            >
                              Refund
                            </button>
                          `
                          : ""
                      }

                    </td>

                  </tr>
                `,
            )
            .join("")}
        </table>
      </div>
    `;

    $("#rp").onclick = () =>
      modal(
        "Record payment",

        `
          <label>
            Booking

            <select name="ref">
              ${bookings
                .map(
                  (b) => `
                    <option>
                      ${b.id}
                    </option>
                  `,
                )
                .join("")}
            </select>

          </label>

          <div class="row">

            <label>
              Amount (₱)

              <input
                name="amt"
                type="number"
                min="1"
                required
              >
            </label>

            <label>
              Method

              <select name="m">
                <option>GCash</option>
                <option>
                  Bank transfer
                </option>
                <option>Cash</option>
              </select>
            </label>

          </div>
        `,

        (d) => {
          ledger.unshift({
            id: "T-" + (504 + ledger.length),

            ref: d.ref,

            amt: +d.amt,

            m: d.m,

            st: "Paid",

            d: "2026-10-02",
          });

          toast("Payment recorded");

          views.ledger(v);
        },
      );

    v.querySelectorAll("[data-v]").forEach(
      (button) =>
        (button.onclick = () => {
          ledger[button.dataset.v].st = "Refund";

          toast("Payment refunded");

          views.ledger(v);
        }),
    );
  },

  access(v) {
    v.innerHTML = /* HTML */ `
      <div class="head">
        <div>
          <h2>My access</h2>

          <p>Signed in as ${role.user}, ${role.name.toLowerCase()}.</p>
        </div>

        <button class="btn ${clocked ? "ghost" : ""}" id="ck">
          ${clocked ? "Clock out" : "Clock in for shift"}
        </button>
      </div>

      <div class="panel tw">
        <table>
          <tr>
            <th>Service</th>
            <th>What you can do</th>
            <th>Allowed</th>
          </tr>

          ${PERMS.map(
            (p) => `
                <tr>

                  <td>
                    ${p[0]}
                  </td>

                  <td>
                    ${p[2]}
                  </td>

                  <td
                    class="${can(p[1]) ? "ok" : "no"}"
                  >
                    ${can(p[1]) ? "Yes" : "No"}
                  </td>

                </tr>
              `,
          ).join("")}
        </table>
      </div>
    `;

    $("#ck").onclick = () => {
      clocked = !clocked;

      toast(clocked ? "Clocked in" : "Clocked out");

      views.access(v);
    };
  },
};

/* ============================================================
   BOOKING ACTIONS
   ============================================================ */

function acts(b) {
  if (!can("booking_manage")) {
    return '<span class="no">View only</span>';
  }

  const actions = [];

  const add = (key, label, cls = "") => {
    actions.push(`
      <button
        class="btn sm ${cls}"
        data-id="${b.id}"
        data-a="${key}"
      >
        ${label}
      </button>
    `);
  };

  if (b.st === "Pending") {
    add("Confirmed", "Approve");

    add("Rejected", "Reject", "ghost");
  }

  if (b.st === "Confirmed") {
    add("Checked-in", "Check in");

    if (can("booking_cancel")) {
      add("Cancelled", "Cancel", "ghost");
    }
  }

  if (b.st === "Checked-in") {
    add("Checked-out", "Check out");
  }

  return actions.join("") || '<span class="no">None</span>';
}

function step(id, st) {
  const booking = bookings.find((x) => x.id === id);

  if (!booking) return;

  booking.st = st;

  const room = rooms.find((r) => r.no === booking.room);

  if (room) {
    if (st === "Confirmed") {
      room.st = "Reserved";
    }

    if (st === "Checked-in") {
      room.st = "Occupied";
    }

    if (st === "Checked-out") {
      room.st = "Cleaning";
    }
  }

  toast(`${id}: ${st.toLowerCase()}`);

  route();
}

function newBooking() {
  modal(
    "New booking",

    `
      <label>
        Guest

        <select name="guest">
          ${members
            .map(
              (m) => `
                <option>
                  ${m.name}
                </option>
              `,
            )
            .join("")}
        </select>

      </label>

      <label>
        Room

        <select name="room">
          ${rooms
            .map(
              (r) => `
                <option>
                  ${r.no}
                </option>
              `,
            )
            .join("")}
        </select>

      </label>

      <div class="row">

        <label>
          Check in

          <input
            name="in"
            type="date"
            value="2026-10-09"
            required
          >
        </label>

        <label>
          Check out

          <input
            name="out"
            type="date"
            value="2026-10-11"
            required
          >
        </label>

      </div>

      <label>
        Payment

        <select name="pay">
          <option>GCash</option>
          <option>
            Bank transfer
          </option>
          <option>Cash</option>
        </select>

      </label>
    `,

    (d) => {
      if (d.out <= d.in) {
        toast("Check out must be after check in");

        return false;
      }

      if (overlap(d.room, d.in, d.out)) {
        toast(`Room ${d.room} is already booked for those dates`);

        return false;
      }

      bookings.unshift({
        id: "B-" + seq++,

        guest: d.guest,

        room: d.room,

        in: d.in,

        out: d.out,

        pay: d.pay,

        st: "Pending",
      });

      toast("Booking created and waiting for approval");

      route();
    },

    "Create booking",
  );
}

/* ============================================================
   STAFF PORTAL INITIALIZATION
   ============================================================ */

// Authentication is handled outside this dashboard.
// For now, this portal is hardcoded to Supervisor.
document.addEventListener("DOMContentLoaded", () => {
  const app = $("#app");

  if (!app) {
    console.error("CondoManage staff portal: #app was not found.");

    return;
  }

  app.classList.remove("hidden");

  const name = $("#meName");

  const avatar = $("#av");

  const roleName = $("#meRole");

  if (name) {
    name.textContent = role.user;
  }

  if (avatar) {
    avatar.textContent = role.user
      .split(" ")
      .map((w) => w[0])
      .join("");
  }

  if (roleName) {
    roleName.textContent = role.name;
  }

  buildNav();

  if (!location.hash) {
    location.hash = "dashboard";
  }

  route();

  const menuButton = $("#kb");

  const menu = $("#menu");

  const signOutButton = $("#out");

  if (menuButton && menu) {
    menuButton.onclick = () => menu.classList.toggle("hidden");
  }

  if (signOutButton) {
    signOutButton.onclick = () => {
      toast("Authentication is handled by the login page.");

      if (menu) {
        menu.classList.add("hidden");
      }
    };
  }
});
