// ---------- Инициализация данных в localStorage ----------
const DEFAULT_SERVICES = [
  {
    id: 1,
    name: "Классическое наращивание",
    classification_id: 1,
    price: 1600,
    classification_name: "Наращивание ресниц",
  },
  {
    id: 2,
    name: "2 / 2.5 объем наращивания",
    classification_id: 1,
    price: 1800,
    classification_name: "Наращивание ресниц",
  },
  {
    id: 3,
    name: "3 / 3.5 объем наращивания",
    classification_id: 1,
    price: 2400,
    classification_name: "Наращивание ресниц",
  },
  {
    id: 4,
    name: "2д",
    classification_id: 2,
    price: 1650,
    classification_name: "Эффект накрашенных ресниц",
  },
  {
    id: 5,
    name: "2.5д",
    classification_id: 2,
    price: 1750,
    classification_name: "Эффект накрашенных ресниц",
  },
  {
    id: 6,
    name: "3д",
    classification_id: 2,
    price: 1850,
    classification_name: "Эффект накрашенных ресниц",
  },
  {
    id: 7,
    name: "3.5д",
    classification_id: 2,
    price: 2200,
    classification_name: "Эффект накрашенных ресниц",
  },
  {
    id: 8,
    name: "Ресниц без окрашивания",
    classification_id: 3,
    price: 800,
    classification_name: "Ламинирование",
  },
  {
    id: 9,
    name: "Ресниц с окрашиванием",
    classification_id: 3,
    price: 1000,
    classification_name: "Ламинирование",
  },
  {
    id: 10,
    name: "Бровей без + коррекция",
    classification_id: 3,
    price: 1100,
    classification_name: "Ламинирование",
  },
  {
    id: 11,
    name: "Бровей с окрашиванием",
    classification_id: 3,
    price: 1300,
    classification_name: "Ламинирование",
  },
  {
    id: 12,
    name: "Коррекция бровей",
    classification_id: 4,
    price: 350,
    classification_name: "Бровки",
  },
  {
    id: 13,
    name: "Окрашивание бровей",
    classification_id: 4,
    price: 500,
    classification_name: "Бровки",
  },
  {
    id: 14,
    name: "Коррекция + окрашивание",
    classification_id: 4,
    price: 750,
    classification_name: "Бровки",
  },
  {
    id: 15,
    name: "Объем 1 / 1.5 + брови",
    classification_id: 5,
    price: 2200,
    classification_name: "Микс ресницы + брови",
  },
  {
    id: 16,
    name: "Объем 2 / 2.5 + брови",
    classification_id: 5,
    price: 2400,
    classification_name: "Микс ресницы + брови",
  },
  {
    id: 17,
    name: "Объем 3 / 3.5 + брови",
    classification_id: 5,
    price: 2700,
    classification_name: "Микс ресницы + брови",
  },
];
const DEFAULT_CLASSIFICATIONS = [
  { id: 1, name: "Наращивание ресниц" },
  { id: 2, name: "Эффект накрашенных ресниц" },
  { id: 3, name: "Ламинирование" },
  { id: 4, name: "Бровки" },
  { id: 5, name: "Микс ресницы + брови" },
];
const DEFAULT_DATE_SLOTS = [
  { id: 1, the_date: "2026-05-20" },
  { id: 2, the_date: "2026-05-21" },
  { id: 3, the_date: "2026-05-22" },
];
const DEFAULT_TIME_SLOTS = [
  { id: 1, time: "10:00" },
  { id: 2, time: "12:30" },
  { id: 3, time: "15:00" },
  { id: 4, time: "17:30" },
];
const DEFAULT_USERS = [
  {
    id: 1,
    name: "Admin",
    phone: "+71234567890",
    email: "admin@beauty.com",
    password: "admin123",
    role: 1,
  },
  {
    id: 2,
    name: "Евдакия",
    phone: "+79638520102",
    email: "client@example.com",
    password: "123456",
    role: 0,
  },
];

function initStorage() {
  if (!localStorage.getItem("beauty_services"))
    localStorage.setItem("beauty_services", JSON.stringify(DEFAULT_SERVICES));
  if (!localStorage.getItem("beauty_classifications"))
    localStorage.setItem(
      "beauty_classifications",
      JSON.stringify(DEFAULT_CLASSIFICATIONS),
    );
  if (!localStorage.getItem("beauty_date_slots"))
    localStorage.setItem(
      "beauty_date_slots",
      JSON.stringify(DEFAULT_DATE_SLOTS),
    );
  if (!localStorage.getItem("beauty_time_slots"))
    localStorage.setItem(
      "beauty_time_slots",
      JSON.stringify(DEFAULT_TIME_SLOTS),
    );
  if (!localStorage.getItem("beauty_appointments"))
    localStorage.setItem("beauty_appointments", JSON.stringify([]));
  if (!localStorage.getItem("beauty_users")) {
    localStorage.setItem("beauty_users", JSON.stringify(DEFAULT_USERS));
    localStorage.setItem("beauty_next_user_id", "3");
  }
  if (!localStorage.getItem("beauty_next_appointment_id"))
    localStorage.setItem("beauty_next_appointment_id", "1");
  if (!localStorage.getItem("beauty_next_date_id"))
    localStorage.setItem("beauty_next_date_id", "4");
  if (!localStorage.getItem("beauty_next_time_id"))
    localStorage.setItem("beauty_next_time_id", "5");
}
initStorage();

// Геттеры
function getServices() {
  return JSON.parse(localStorage.getItem("beauty_services"));
}
function getClassifications() {
  return JSON.parse(localStorage.getItem("beauty_classifications"));
}
function getDateSlots() {
  return JSON.parse(localStorage.getItem("beauty_date_slots"));
}
function getTimeSlots() {
  return JSON.parse(localStorage.getItem("beauty_time_slots"));
}
function getAppointments() {
  return JSON.parse(localStorage.getItem("beauty_appointments"));
}
function saveAppointments(apps) {
  localStorage.setItem("beauty_appointments", JSON.stringify(apps));
}
function getUsers() {
  return JSON.parse(localStorage.getItem("beauty_users"));
}
function saveUsers(users) {
  localStorage.setItem("beauty_users", JSON.stringify(users));
}

function getCurrentUser() {
  const userStr = localStorage.getItem("beauty_current_user");
  return userStr ? JSON.parse(userStr) : null;
}
function setCurrentUser(user) {
  localStorage.setItem("beauty_current_user", JSON.stringify(user));
}
function logout() {
  localStorage.removeItem("beauty_current_user");
  window.location.href = "index.html";
}

function escapeHtml(str) {
  if (!str) return "";
  return str.replace(/[&<>]/g, function (m) {
    if (m === "&") return "&amp;";
    if (m === "<") return "&lt;";
    if (m === ">") return "&gt;";
    return m;
  });
}

// Динамическое меню
function loadMenu() {
  const user = getCurrentUser();
  const isLogged = !!user;
  const isAdmin = isLogged && user.role === 1;
  const menuContainer = document.getElementById("dynamic-menu");
  if (!menuContainer) return;
  let menuHtml = `
        <li><a href="index.html">ГЛАВНАЯ</a></li>
        <li><a href="service.html">УСЛУГИ</a></li>
    `;
  if (isLogged) {
    menuHtml += `<li><a href="personal_cabinet.html">ЛИЧНЫЙ КАБИНЕТ</a></li>`;
    if (isAdmin) menuHtml += `<li><a href="admin.html">АДМИН-ПАНЕЛЬ</a></li>`;
    menuHtml += `<li><a href="#" id="logout-link" class="logout-btn">ВЫЙТИ</a></li>`;
  } else {
    menuHtml += `<li><a href="auth.html">ВОЙТИ</a></li>
                     <li><a href="registration.html">РЕГИСТРАЦИЯ</a></li>`;
  }
  menuContainer.innerHTML = menuHtml;
  const logoutLink = document.getElementById("logout-link");
  if (logoutLink)
    logoutLink.addEventListener("click", (e) => {
      e.preventDefault();
      logout();
    });
}

// Вызов при загрузке любой страницы
document.addEventListener("DOMContentLoaded", () => {
  loadMenu();
});
