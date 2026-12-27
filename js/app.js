const STORAGE_KEY = "hotel_dashboard_state_v1";

const DEFAULT_ROOMS = [
    { id: "101", number: "101", type: "Standard Single", symbol: "🛏️", status: "available", rate: 2200, guest: null },
    { id: "102", number: "102", type: "Standard Double", symbol: "🛌", status: "occupied", rate: 3200, guest: "Rohan Deshmukh" },
    { id: "103", number: "103", type: "Deluxe King", symbol: "👑", status: "cleaning", rate: 4500, guest: null },
    { id: "104", number: "104", type: "Executive Suite", symbol: "✨", status: "available", rate: 6800, guest: null },
    { id: "201", number: "201", type: "Standard Double", symbol: "🛌", status: "occupied", rate: 3200, guest: "Ananya Kulkarni" },
    { id: "202", number: "202", type: "Deluxe King", symbol: "👑", status: "available", rate: 4500, guest: null },
    { id: "203", number: "203", type: "Family Room", symbol: "👨‍👩‍👧‍👦", status: "available", rate: 5400, guest: null },
    { id: "204", number: "204", type: "Executive Suite", symbol: "✨", status: "cleaning", rate: 6800, guest: null }
];

const DEFAULT_RESERVATIONS = [
    {
        id: "RES-1001",
        guestName: "Rohan Deshmukh",
        guestPhone: "+91 98220 11223",
        roomNumber: "102",
        roomType: "Standard Double",
        checkIn: "2026-12-26",
        checkOut: "2026-12-28",
        nights: 2,
        total: 7552,
        status: "Checked-In"
    },
    {
        id: "RES-1002",
        guestName: "Ananya Kulkarni",
        guestPhone: "+91 98901 44556",
        roomNumber: "201",
        roomType: "Standard Double",
        checkIn: "2026-12-27",
        checkOut: "2026-12-29",
        nights: 2,
        total: 7552,
        status: "Confirmed"
    }
];

const TAX_RATE = 0.18; // 18% GST

let state = loadState();
let activeFilter = "all";
let searchQuery = "";

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return {
                rooms: structuredClone(DEFAULT_ROOMS),
                reservations: structuredClone(DEFAULT_RESERVATIONS)
            };
        }
        const parsed = JSON.parse(raw);
        return {
            rooms: Array.isArray(parsed.rooms) ? parsed.rooms : structuredClone(DEFAULT_ROOMS),
            reservations: Array.isArray(parsed.reservations) ? parsed.reservations : structuredClone(DEFAULT_RESERVATIONS)
        };
    } catch {
        return {
            rooms: structuredClone(DEFAULT_ROOMS),
            reservations: structuredClone(DEFAULT_RESERVATIONS)
        };
    }
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(amount || 0);
}

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

function calculateNights(checkInStr, checkOutStr) {
    if (!checkInStr || !checkOutStr) return 0;
    const start = new Date(checkInStr);
    const end = new Date(checkOutStr);
    const diffMs = end - start;
    const nights = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights : 0;
}

/* KPI RENDERING */
function renderKPIs() {
    const totalRooms = state.rooms.length;
    const availableCount = state.rooms.filter(r => r.status === "available").length;
    const occupiedCount = state.rooms.filter(r => r.status === "occupied").length;
    const cleaningCount = state.rooms.filter(r => r.status === "cleaning").length;

    const occupancyPct = totalRooms ? Math.round((occupiedCount / totalRooms) * 100) : 0;
    const revenueTotal = state.reservations.reduce((sum, item) => sum + (Number(item.total) || 0), 0);

    const kpiOccupancy = document.getElementById("kpiOccupancy");
    const kpiOccupancyBar = document.getElementById("kpiOccupancyBar");
    const kpiAvailable = document.getElementById("kpiAvailable");
    const kpiCleaning = document.getElementById("kpiCleaning");
    const kpiRevenue = document.getElementById("kpiRevenue");

    if (kpiOccupancy) kpiOccupancy.textContent = `${occupancyPct}%`;
    if (kpiOccupancyBar) kpiOccupancyBar.style.width = `${occupancyPct}%`;
    if (kpiAvailable) kpiAvailable.textContent = availableCount;
    if (kpiCleaning) kpiCleaning.textContent = cleaningCount;
    if (kpiRevenue) kpiRevenue.textContent = formatCurrency(revenueTotal);
}

/* ROOM GRID RENDERING */
function getStatusLabel(status) {
    if (status === "available") return "AVAILABLE";
    if (status === "occupied") return "OCCUPIED";
    if (status === "cleaning") return "CLEANING";
    return status.toUpperCase();
}

function getActionLabel(status) {
    if (status === "available") return "Book Room";
    if (status === "occupied") return "Check Out";
    if (status === "cleaning") return "Mark Ready";
    return "Update";
}

function renderRooms() {
    const grid = document.getElementById("roomGrid");
    const countLabel = document.getElementById("roomCountLabel");
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = state.rooms.filter(room => {
        const matchesFilter = activeFilter === "all" || room.status === activeFilter;
        const matchesSearch =
            !q ||
            room.number.toLowerCase().includes(q) ||
            room.type.toLowerCase().includes(q) ||
            (room.guest && room.guest.toLowerCase().includes(q));
        return matchesFilter && matchesSearch;
    });

    if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} of ${state.rooms.length} rooms`;
    }

    if (!filtered.length) {
        grid.innerHTML = `<div class="empty-state">No rooms match your current filter or search.</div>`;
        return;
    }

    grid.innerHTML = filtered
        .map(room => `
            <article class="room-card" data-room-id="${room.id}">
                <div class="room-card-top">
                    <div>
                        <div class="room-number">Room ${room.number}</div>
                        <div class="room-type">${room.type}</div>
                    </div>
                    <div class="room-symbol" aria-hidden="true">${room.symbol || "🏨"}</div>
                </div>

                <div style="margin-top: 12px;">
                    <span class="status-badge status-${room.status}">${getStatusLabel(room.status)}</span>
                </div>

                <hr class="room-divider" />

                <div class="room-guest">
                    ${room.guest ? `Guest: <strong>${room.guest}</strong>` : "No active guest"}
                </div>

                <div class="room-card-bottom">
                    <div class="room-price">${formatCurrency(room.rate)} <small>/ night</small></div>
                    <button type="button" class="room-action" data-action="room-btn" data-room-id="${room.id}">
                        ${getActionLabel(room.status)}
                    </button>
                </div>
            </article>
        `)
        .join("");
}

/* RESERVATION TABLE RENDERING */
function renderReservations() {
    const tbody = document.getElementById("reservationsBody");
    if (!tbody) return;

    if (!state.reservations.length) {
        tbody.innerHTML = `<tr><td colspan="7" class="empty-table">No reservations found.</td></tr>`;
        return;
    }

    tbody.innerHTML = state.reservations
        .map(res => `
            <tr>
                <td><strong>${res.id}</strong></td>
                <td class="guest-cell">
                    <strong>${res.guestName}</strong>
                    <small>${res.guestPhone || "—"}</small>
                </td>
                <td>Room ${res.roomNumber} <small>(${res.roomType})</small></td>
                <td>${res.checkIn} → ${res.checkOut} (${res.nights}n)</td>
                <td><strong>${formatCurrency(res.total)}</strong></td>
                <td><span class="status-badge status-available table-status">${res.status}</span></td>
                <td>
                    <button type="button" class="room-action" data-action="cancel-res" data-res-id="${res.id}">
                        Cancel
                    </button>
                </td>
            </tr>
        `)
        .join("");
}

/* ROOM ACTIONS */
function handleRoomAction(roomId) {
    const room = state.rooms.find(r => r.id === roomId);
    if (!room) return;

    if (room.status === "available") {
        openBookingModal(room.id);
        return;
    }

    if (room.status === "occupied") {
        const guestName = room.guest || "Guest";
        room.status = "cleaning";
        room.guest = null;
        saveState();
        renderAll();
        showToast(`${guestName} checked out from Room ${room.number}. Marked for cleaning.`);
        return;
    }

    if (room.status === "cleaning") {
        room.status = "available";
        room.guest = null;
        saveState();
        renderAll();
        showToast(`Room ${room.number} is now available.`);
    }
}

function cancelReservation(resId) {
    const idx = state.reservations.findIndex(r => r.id === resId);
    if (idx === -1) return;

    const [removed] = state.reservations.splice(idx, 1);
    const room = state.rooms.find(r => r.number === removed.roomNumber);
    if (room && room.guest === removed.guestName) {
        room.status = "available";
        room.guest = null;
    }

    saveState();
    renderAll();
    showToast(`Reservation ${removed.id} cancelled.`);
}

/* MODAL & BOOKING FORM */
function populateRoomSelect(selectedRoomId = null) {
    const select = document.getElementById("bookingRoom");
    if (!select) return;

    const availableRooms = state.rooms.filter(r => r.status === "available");
    select.innerHTML = availableRooms.length
        ? availableRooms
            .map(r => `<option value="${r.id}">${r.number} — ${r.type} (${formatCurrency(r.rate)}/night)</option>`)
            .join("")
        : `<option value="">No available rooms</option>`;

    if (selectedRoomId && availableRooms.some(r => r.id === selectedRoomId)) {
        select.value = selectedRoomId;
    }
}

function updatePriceSummary() {
    const roomId = document.getElementById("bookingRoom")?.value;
    const checkIn = document.getElementById("checkInDate")?.value;
    const checkOut = document.getElementById("checkOutDate")?.value;

    const nightsEl = document.getElementById("summaryNights");
    const subtotalEl = document.getElementById("summarySubtotal");
    const taxEl = document.getElementById("summaryTax");
    const totalEl = document.getElementById("summaryTotal");

    const room = state.rooms.find(r => r.id === roomId);
    const nights = calculateNights(checkIn, checkOut);

    if (!room || nights <= 0) {
        if (nightsEl) nightsEl.textContent = "0";
        if (subtotalEl) subtotalEl.textContent = formatCurrency(0);
        if (taxEl) taxEl.textContent = formatCurrency(0);
        if (totalEl) totalEl.textContent = formatCurrency(0);
        return;
    }

    const subtotal = room.rate * nights;
    const tax = Math.round(subtotal * TAX_RATE);
    const total = subtotal + tax;

    if (nightsEl) nightsEl.textContent = String(nights);
    if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
    if (taxEl) taxEl.textContent = formatCurrency(tax);
    if (totalEl) totalEl.textContent = formatCurrency(total);
}

function openBookingModal(preselectedRoomId = null) {
    const modal = document.getElementById("bookingModal");
    const errorEl = document.getElementById("bookingError");
    if (!modal) return;

    if (errorEl) errorEl.textContent = "";
    populateRoomSelect(preselectedRoomId);

    const today = new Date().toISOString().split("T")[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

    const checkInInput = document.getElementById("checkInDate");
    const checkOutInput = document.getElementById("checkOutDate");
    if (checkInInput && !checkInInput.value) checkInInput.value = today;
    if (checkOutInput && !checkOutInput.value) checkOutInput.value = tomorrow;

    updatePriceSummary();
    modal.hidden = false;
}

function closeBookingModal() {
    const modal = document.getElementById("bookingModal");
    if (modal) modal.hidden = true;
}

function handleBookingSubmit(e) {
    e.preventDefault();
    const errorEl = document.getElementById("bookingError");
    const guestName = document.getElementById("guestName")?.value.trim();
    const guestPhone = document.getElementById("guestPhone")?.value.trim();
    const roomId = document.getElementById("bookingRoom")?.value;
    const checkIn = document.getElementById("checkInDate")?.value;
    const checkOut = document.getElementById("checkOutDate")?.value;

    const nights = calculateNights(checkIn, checkOut);
    const room = state.rooms.find(r => r.id === roomId && r.status === "available");

    if (!guestName) {
        if (errorEl) errorEl.textContent = "Please enter guest name.";
        return;
    }
    if (!room) {
        if (errorEl) errorEl.textContent = "Please select an available room.";
        return;
    }
    if (nights <= 0) {
        if (errorEl) errorEl.textContent = "Check-out date must be after check-in date.";
        return;
    }

    const subtotal = room.rate * nights;
    const total = subtotal + Math.round(subtotal * TAX_RATE);
    const resId = `RES-${Math.floor(1000 + Math.random() * 9000)}`;

    state.reservations.unshift({
        id: resId,
        guestName,
        guestPhone,
        roomNumber: room.number,
        roomType: room.type,
        checkIn,
        checkOut,
        nights,
        total,
        status: "Confirmed"
    });

    room.status = "occupied";
    room.guest = guestName;

    saveState();
    renderAll();
    closeBookingModal();
    e.target.reset();
    showToast(`Booked Room ${room.number} for ${guestName} (${resId}).`);
}

/* EVENT LISTENERS & INIT */
function bindEvents() {
    // Mobile sidebar toggle
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.querySelector(".sidebar");
    menuToggle?.addEventListener("click", () => {
        sidebar?.classList.toggle("open");
    });

    // Close sidebar when nav link clicked on mobile
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
            link.classList.add("active");
            sidebar?.classList.remove("open");
        });
    });

    // Search input
    document.getElementById("roomSearch")?.addEventListener("input", e => {
        searchQuery = e.target.value;
        renderRooms();
    });

    // Filter pills
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeFilter = btn.dataset.filter || "all";
            renderRooms();
        });
    });

    // Room card action delegation
    document.getElementById("roomGrid")?.addEventListener("click", e => {
        const btn = e.target.closest("[data-action='room-btn']");
        if (!btn) return;
        handleRoomAction(btn.dataset.roomId);
    });

    // Reservation table action delegation
    document.getElementById("reservationsBody")?.addEventListener("click", e => {
        const btn = e.target.closest("[data-action='cancel-res']");
        if (!btn) return;
        cancelReservation(btn.dataset.resId);
    });

    // Open / Close Booking Modal
    document.getElementById("openBookingBtn")?.addEventListener("click", () => openBookingModal());
    document.getElementById("closeModalBtn")?.addEventListener("click", closeBookingModal);
    document.getElementById("bookingModal")?.addEventListener("click", e => {
        if (e.target.id === "bookingModal") closeBookingModal();
    });

    // Live price update on form change
    ["bookingRoom", "checkInDate", "checkOutDate"].forEach(id => {
        document.getElementById(id)?.addEventListener("change", updatePriceSummary);
    });

    document.getElementById("bookingForm")?.addEventListener("submit", handleBookingSubmit);

    // Reset demo data button (optional)
    document.getElementById("resetDataBtn")?.addEventListener("click", () => {
        state = {
            rooms: structuredClone(DEFAULT_ROOMS),
            reservations: structuredClone(DEFAULT_RESERVATIONS)
        };
        saveState();
        renderAll();
        showToast("Dashboard data reset to default.");
    });

    // Live clock in topbar (optional)
    const clockEl = document.getElementById("liveClock");
    if (clockEl) {
        const updateClock = () => {
            clockEl.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        };
        updateClock();
        setInterval(updateClock, 30000);
    }
}

function renderAll() {
    renderKPIs();
    renderRooms();
    renderReservations();
}

document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    renderAll();
});