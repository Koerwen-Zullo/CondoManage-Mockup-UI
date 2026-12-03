<div align="center">

<!-- Animated Neon Header Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:090d16,50:6a00f4,100:00f5d4&height=200&section=header&text=CONDOMANAGE%20UI&fontSize=48&fontColor=00f5d4&fontAlignY=38&desc=Multi-Role%20Condo%20Management%20Prototype&descAlignY=58&descColor=ff007f" width="100%" />

<!-- Neon Typing Tagline -->
<a href="https://github.com/Koerwen-Zullo/CondoManage-Mockup-UI">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1000&color=00F5D4&center=true&vCenter=true&width=680&lines=Multi-Role+Condominium+%26+Transient+UI;Admin%2C+Staff+%26+Guest+Dashboard+Portals;RBAC+Permission+Matrix+%26+Interactive+Modals;Built+with+HTML5%2C+Bootstrap+5+%26+Vanilla+JS" alt="Typing SVG" />
</a>

<br/>

<!-- Neon Shields.io Badges -->
![HTML5](https://img.shields.io/badge/HTML5-52.2%25-090d16?style=for-the-badge&logo=html5&logoColor=00f5d4&labelColor=141b2d&color=00f5d4)
![JavaScript](https://img.shields.io/badge/JAVASCRIPT-ES6%2B-090d16?style=for-the-badge&logo=javascript&logoColor=ff007f&labelColor=141b2d&color=ff007f)
![Bootstrap](https://img.shields.io/badge/UI-BOOTSTRAP%205.3-090d16?style=for-the-badge&logo=bootstrap&logoColor=9b5de5&labelColor=141b2d&color=9b5de5)
![Live Demo](https://img.shields.io/badge/DEPLOY-VERCEL-090d16?style=for-the-badge&logo=vercel&logoColor=00bbf9&labelColor=141b2d&color=00bbf9)

</div>

---

## `⚡` Overview

**CondoManage Mockup UI** is a responsive front-end prototype for a condominium and transient staycation management platform. Built with **HTML5**, **CSS3**, **Bootstrap 5**, and **Vanilla JavaScript**, it models end-to-end property workflows across a public landing showcase and three dedicated role-based portals (**Guest**, **Staff**, and **Admin**).

> [!TIP]
> **Demo Login Credentials (`index.html`):**
> * **Guest:** `user@gmail.com` / `user123`
> * **Staff:** `staff@gmail.com` / `staff123`
> * **Admin:** `admin@gmail.com` / `admin123`

---

## `✦` Core Features & Role Portals

| Portal | Entry File | Key Capabilities |
| :--- | :--- | :--- |
| **`🌐` Landing & Auth** | `index.html` | Hero showcase, auto-rotating room slideshow (`welcome.page.slideshow.js`), and liquid-glass Login/Sign-Up modal routing users by role. |
| **`🧳` Guest Dashboard** | `dashboard.user.html` | Stay booking modal, room tier previews (`Deluxe`, `Standard`, `Family`, `Executive`), booking history, and condo info. |
| **`🛎️` Staff Portal** | `dashboard.staff.html` | Role-based access control (`Front desk` vs. `Supervisor`), check-in/out lifecycle, room status board, member directory, stock adjustments, and payment ledger. |
| **`🛡️` Admin Console** | `dashboard.admin.html` | KPI metrics, resident/unit/booking CRUD modals, inventory alerts, staff management, audit log, and financial/occupancy reports. |

---

## `🧬` Role Routing & Architecture

```mermaid
flowchart LR
    Landing([index.html<br/>Landing & Auth Modal]) -->|Role Router| AuthCheck{enterDashboardBaseOnRole}

    AuthCheck -->|user@gmail.com| Guest[Guest Portal<br/>dashboard.user.html]
    AuthCheck -->|staff@gmail.com| Staff[Staff Portal<br/>dashboard.staff.html]
    AuthCheck -->|admin@gmail.com| Admin[Admin Console<br/>dashboard.admin.html]

    subgraph StaffRBAC [Staff RBAC Engine]
        Desk[Front Desk Role]
        Sup[Supervisor Role]
    end

    subgraph AdminViews [Admin SPA Views]
        KPIs[KPIs & Analytics]
        CRUD[Residents / Units / Bookings]
        Audit[Transactions & Audit Log]
    end

    Staff --> StaffRBAC
    Admin --> AdminViews
