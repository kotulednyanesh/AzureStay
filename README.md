
# AzureStay PMS
### Hotel Management & Room Booking Dashboard

AzureStay PMS is a responsive hotel property management system built using vanilla HTML, CSS, and JavaScript.

It provides an interactive dashboard for monitoring hotel room inventory, managing reservations, tracking housekeeping status, and calculating projected nightly revenue.

The application runs entirely in the browser and can be deployed directly to Netlify without a backend or build process.

---

## Features

### 1. Dashboard Analytics
- Live occupancy rate calculation.
- Available room count.
- Housekeeping room count.
- Projected nightly revenue.
- Dynamic KPI updates.

### 2. Room Inventory Management
- View all hotel rooms.
- Available, Occupied, and Cleaning statuses.
- Room types and nightly pricing.
- Guest information for occupied rooms.
- Interactive room management actions.

### 3. Reservation Management
- Create new guest reservations.
- Capture guest name, email, and phone.
- Select available rooms.
- Choose check-in and check-out dates.
- Automatically calculate total nights.
- Dynamically calculate booking amounts.
- Prevent overlapping reservations.

### 4. Housekeeping Management
- Check out guests.
- Automatically move checked-out rooms into Cleaning status.
- Mark cleaned rooms as Available.
- Automatically update room inventory.

### 5. Search & Filtering
- Search by room number.
- Search by room type.
- Search by guest name.
- Filter by room availability status.

### 6. Data Persistence
- Browser localStorage integration.
- Automatically save application changes.
- Restore saved data after page refresh.
- Reset functionality to restore demo data.

### 7. Responsive Interface
- Desktop dashboard.
- Tablet-friendly layouts.
- Mobile navigation.
- Responsive room cards and booking modal.
- Dark navy and cyan/teal visual theme.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic application structure |
| CSS3 | Responsive styling and layouts |
| JavaScript ES6+ | Application logic and interactions |
| CSS Grid | Dashboard and inventory layouts |
| Flexbox | Navigation and component alignment |
| localStorage | Client-side data persistence |
| Netlify | Static website deployment |

No external libraries or frameworks are required.

---

## Project Structure

```text
azurestay-pms/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

---

## Run Locally

1. Download or clone the project.
2. Open the `azurestay-pms` folder.
3. Open `index.html` in your browser.

Alternatively, use the VS Code Live Server extension.

No npm installation or build command is needed.

---

## Netlify Deployment

### Option 1: Drag-and-Drop Deployment

1. Open https://www.netlify.com/
2. Sign in or create a free account.
3. Navigate to the Netlify dashboard.
4. Open the manual deployment / drag-and-drop deployment area.
5. Drag and drop the complete `azurestay-pms` folder.
6. Wait for Netlify to publish the website.
7. Open the generated deployment URL.

Your website is now live!

### Option 2: GitHub Deployment

1. Create a GitHub repository named `azurestay-pms`.
2. Upload all four project files while preserving the folder structure.
3. Open Netlify.
4. Select **Add new project** and import an existing Git repository.
5. Connect your GitHub repository.
6. Configure deployment settings:

   - Build command: Leave empty.
   - Publish directory: `.`

7. Click Deploy.

Netlify will publish your static website.

---

## Resume Project Description

**AzureStay PMS – Hotel Management & Room Booking System**

Developed a responsive hotel property management dashboard using HTML5, CSS3, and vanilla JavaScript.

Key contributions:

- Developed a dynamic room inventory management system with real-time room status tracking.
- Implemented reservation creation with automated pricing and date-based booking validation.
- Built interactive dashboard KPIs for occupancy, availability, housekeeping, and projected revenue.
- Integrated browser localStorage for persistent client-side application data.
- Designed a responsive dark-themed dashboard using CSS Grid and Flexbox.
- Implemented room search, status filtering, and housekeeping workflows.
- Deployed the static web application using Netlify.

---

## Future Enhancements

Potential improvements for future versions:

- Backend integration using Node.js and Express.
- Database integration using MongoDB or MySQL.
- Secure admin authentication.
- Guest check-in and check-out workflows.
- Booking cancellation and modification.
- Payment gateway integration.
- PDF invoices and booking confirmations.
- Monthly revenue analytics.
- Multi-user property management.

---

## Important Notes

This is a frontend demonstration project.

- Data is stored locally in the browser.
- Clearing browser storage can remove saved data.
- There is no server-side authentication.
- Payments are not processed.
- Multiple users and devices do not share reservation data.

For production use, integrate a backend API, database, authentication, and server-side booking validation.

---

## License

This project is available for educational and personal portfolio use.

Built with HTML, CSS, and JavaScript.

**AzureStay PMS — Smarter Hospitality Management.**





# AzureStay PMS
### Hotel Management & Room Booking Dashboard

AzureStay PMS is a responsive hotel property management system built using vanilla HTML, CSS, and JavaScript.

It provides an interactive dashboard for monitoring hotel room inventory, managing reservations, tracking housekeeping status, and calculating projected nightly revenue.

The application runs entirely in the browser and can be deployed directly to Netlify without a backend or build process.

---

## Features

### 1. Dashboard Analytics
- Live occupancy rate calculation.
- Available room count.
- Housekeeping room count.
- Projected nightly revenue.
- Dynamic KPI updates.

### 2. Room Inventory Management
- View all hotel rooms.
- Available, Occupied, and Cleaning statuses.
- Room types and nightly pricing.
- Guest information for occupied rooms.
- Interactive room management actions.

### 3. Reservation Management
- Create new guest reservations.
- Capture guest name, email, and phone.
- Select available rooms.
- Choose check-in and check-out dates.
- Automatically calculate total nights.
- Dynamically calculate booking amounts.
- Prevent overlapping reservations.

### 4. Housekeeping Management
- Check out guests.
- Automatically move checked-out rooms into Cleaning status.
- Mark cleaned rooms as Available.
- Automatically update room inventory.

### 5. Search & Filtering
- Search by room number.
- Search by room type.
- Search by guest name.
- Filter by room availability status.

### 6. Data Persistence
- Browser localStorage integration.
- Automatically save application changes.
- Restore saved data after page refresh.
- Reset functionality to restore demo data.

### 7. Responsive Interface
- Desktop dashboard.
- Tablet-friendly layouts.
- Mobile navigation.
- Responsive room cards and booking modal.
- Dark navy and cyan/teal visual theme.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic application structure |
| CSS3 | Responsive styling and layouts |
| JavaScript ES6+ | Application logic and interactions |
| CSS Grid | Dashboard and inventory layouts |
| Flexbox | Navigation and component alignment |
| localStorage | Client-side data persistence |
| Netlify | Static website deployment |

No external libraries or frameworks are required.

---

## Project Structure

```text
azurestay-pms/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

---