// FixTrack - Standalone JavaScript Application

// DATA STORE
const demoUsers = [
  { id: "user-1", name: "John Doe", email: "customer@fixtrack.com", role: "customer" },
  { id: "user-2", name: "Mike Wilson", email: "tech@fixtrack.com", role: "technician" },
  { id: "user-3", name: "Admin User", email: "admin@fixtrack.com", role: "admin" },
];
let currentUser = null;
let isLoginMode = true;
let selectedRole = "customer";

let tickets = [
  {
    id: "TKT-001",
    customerId: "user-1",
    customerName: "John Doe",
    customerEmail: "customer@fixtrack.com",
    device: "iPhone 14 Pro",
    deviceType: "Smartphone",
    brand: "Apple",
    problem: "Screen cracked after drop, needs full screen replacement",
    status: "pending",
    urgency: "high",
    dateCreated: "2024-01-15",
    history: [
      { id: 1, status: "created", date: "2024-01-15 09:30 AM", note: "Ticket created by customer", icon: "create" },
    ],
  },
  {
    id: "TKT-002",
    customerId: "user-1",
    customerName: "John Doe",
    customerEmail: "customer@fixtrack.com",
    device: "MacBook Air M2",
    deviceType: "Laptop",
    brand: "Apple",
    problem: "Battery not charging properly, drains quickly",
    status: "in-progress",
    urgency: "medium",
    dateCreated: "2024-01-14",
    dateAssigned: "2024-01-14",
    technicianId: "user-2",
    technicianName: "Mike Wilson",
    history: [
      { id: 1, status: "created", date: "2024-01-14 10:00 AM", note: "Ticket created by customer", icon: "create" },
      { id: 2, status: "assigned", date: "2024-01-14 11:00 AM", note: "Assigned to Mike Wilson", icon: "assign" },
      { id: 3, status: "in-progress", date: "2024-01-14 02:00 PM", note: "Started battery diagnostic", icon: "progress" },
    ],
  },
  {
    id: "TKT-003",
    customerId: "user-4",
    customerName: "Sarah Johnson",
    customerEmail: "sarah@email.com",
    device: "Samsung Galaxy S23",
    deviceType: "Smartphone",
    brand: "Samsung",
    problem: "Speaker not working, no audio output",
    status: "in-progress",
    urgency: "low",
    dateCreated: "2024-01-13",
    dateAssigned: "2024-01-13",
    technicianId: "user-2",
    technicianName: "Mike Wilson",
    history: [
      { id: 1, status: "created", date: "2024-01-13 08:00 AM", note: "Ticket created by customer", icon: "create" },
      { id: 2, status: "assigned", date: "2024-01-13 09:00 AM", note: "Assigned to Mike Wilson", icon: "assign" },
      { id: 3, status: "in-progress", date: "2024-01-13 10:30 AM", note: "Inspecting speaker module", icon: "progress" },
    ],
  },
  {
    id: "TKT-004",
    customerId: "user-5",
    customerName: "Michael Brown",
    customerEmail: "michael@email.com",
    device: "iPad Pro 12.9",
    deviceType: "Tablet",
    brand: "Apple",
    problem: "Touch screen unresponsive in certain areas",
    status: "done",
    urgency: "high",
    dateCreated: "2024-01-10",
    dateAssigned: "2024-01-10",
    technicianId: "user-2",
    technicianName: "Mike Wilson",
    cost: 180,
    history: [
      { id: 1, status: "created", date: "2024-01-10 09:00 AM", note: "Ticket created by customer", icon: "create" },
      { id: 2, status: "assigned", date: "2024-01-10 09:30 AM", note: "Assigned to Mike Wilson", icon: "assign" },
      { id: 3, status: "in-progress", date: "2024-01-10 11:00 AM", note: "Digitizer replacement started", icon: "progress" },
      { id: 4, status: "done", date: "2024-01-11 03:00 PM", note: "Repair completed, digitizer replaced", icon: "done" },
    ],
  },
  {
    id: "TKT-005",
    customerId: "user-1",
    customerName: "John Doe",
    customerEmail: "customer@fixtrack.com",
    device: "Dell XPS 15",
    deviceType: "Laptop",
    brand: "Dell",
    problem: "Keyboard keys stuck, multiple keys not registering",
    status: "pending",
    urgency: "medium",
    dateCreated: "2024-01-09",
    history: [
      { id: 1, status: "created", date: "2024-01-09 02:00 PM", note: "Ticket created by customer", icon: "create" },
    ],
  },
  {
    id: "TKT-006",
    customerId: "user-6",
    customerName: "Emily Davis",
    customerEmail: "emily@email.com",
    device: "Sony PS5 Controller",
    deviceType: "Gaming",
    brand: "Sony",
    problem: "Joystick drift issue affecting gameplay",
    status: "done",
    urgency: "low",
    dateCreated: "2024-01-08",
    dateAssigned: "2024-01-08",
    technicianId: "user-2",
    technicianName: "Mike Wilson",
    cost: 45,
    history: [
      { id: 1, status: "created", date: "2024-01-08 11:00 AM", note: "Ticket created by customer", icon: "create" },
      { id: 2, status: "assigned", date: "2024-01-08 11:30 AM", note: "Assigned to Mike Wilson", icon: "assign" },
      { id: 3, status: "in-progress", date: "2024-01-08 01:00 PM", note: "Joystick module replacement", icon: "progress" },
      { id: 4, status: "done", date: "2024-01-08 04:00 PM", note: "Repair completed successfully", icon: "done" },
    ],
  },
];

const users = [
  { id: 1, name: "John Doe", email: "customer@fixtrack.com", role: "Customer" },
  { id: 2, name: "Mike Wilson", email: "tech@fixtrack.com", role: "Technician" },
  { id: 3, name: "Lisa Chen", email: "lisa@fixtrack.com", role: "Technician" },
  { id: 4, name: "Sarah Wilson", email: "sarah@email.com", role: "Customer" },
  { id: 5, name: "Admin User", email: "admin@fixtrack.com", role: "Admin" },
];

// ===========================================
// INITIALIZATION
// ===========================================

document.addEventListener("DOMContentLoaded", function() {
  initAuth();
  checkStoredSession();
});

function initAuth() {
  var toggleBtn = document.getElementById("toggle-password");
  var passwordInput = document.getElementById("password");
  var eyeIcon = document.getElementById("eye-icon");
  var eyeOffIcon = document.getElementById("eye-off-icon");

  toggleBtn.addEventListener("click", function() {
    var isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    eyeIcon.classList.toggle("hidden", isPassword);
    eyeOffIcon.classList.toggle("hidden", !isPassword);
  });

  document.getElementById("auth-toggle").addEventListener("click", toggleAuthMode);
  document.getElementById("auth-form").addEventListener("submit", handleAuthSubmit);
  document.getElementById("role-customer").addEventListener("click", function() { selectRole("customer"); });
  document.getElementById("role-technician").addEventListener("click", function() { selectRole("technician"); });

  var demoBtns = document.querySelectorAll(".demo-btn");
  demoBtns.forEach(function(btn) {
    btn.addEventListener("click", function() { handleDemoLogin(btn.dataset.email); });
  });
}

function checkStoredSession() {
  var storedUser = localStorage.getItem("fixtrack_user");
  if (storedUser) {
    currentUser = JSON.parse(storedUser);
    showDashboard();
  }
}

// ===========================================
// AUTHENTICATION
// ===========================================

function toggleAuthMode() {
  isLoginMode = !isLoginMode;
  var title = document.getElementById("auth-title");
  var subtitle = document.getElementById("auth-subtitle");
  var toggleText = document.getElementById("toggle-text");
  var toggleBtn = document.getElementById("auth-toggle");
  var submitText = document.getElementById("submit-text");
  var nameField = document.getElementById("name-field");
  var confirmField = document.getElementById("confirm-password-field");
  var roleSelector = document.getElementById("role-selector");
  var demoAccounts = document.getElementById("demo-accounts");
  var errorDiv = document.getElementById("auth-error");

  errorDiv.classList.add("hidden");

  if (isLoginMode) {
    title.textContent = "Welcome Back";
    subtitle.textContent = "Sign in to manage your repairs";
    toggleText.textContent = "Don't have an account? ";
    toggleBtn.textContent = "Register";
    submitText.textContent = "Sign In";
    nameField.classList.add("hidden");
    confirmField.classList.add("hidden");
    roleSelector.classList.add("hidden");
    demoAccounts.classList.remove("hidden");
  } else {
    title.textContent = "Create Account";
    subtitle.textContent = "Join FixTrack to get started";
    toggleText.textContent = "Already have an account? ";
    toggleBtn.textContent = "Sign In";
    submitText.textContent = "Create Account";
    nameField.classList.remove("hidden");
    confirmField.classList.remove("hidden");
    roleSelector.classList.remove("hidden");
    demoAccounts.classList.add("hidden");
  }
}

function selectRole(role) {
  selectedRole = role;
  var customerBtn = document.getElementById("role-customer");
  var technicianBtn = document.getElementById("role-technician");

  if (role === "customer") {
    customerBtn.className = "flex-1 py-3 rounded-xl font-medium transition-all bg-[#F59E0B] text-[#0A0F1E]";
    technicianBtn.className = "flex-1 py-3 rounded-xl font-medium transition-all glass-input text-white hover:border-[#F59E0B]/50";
  } else {
    technicianBtn.className = "flex-1 py-3 rounded-xl font-medium transition-all bg-[#F59E0B] text-[#0A0F1E]";
    customerBtn.className = "flex-1 py-3 rounded-xl font-medium transition-all glass-input text-white hover:border-[#F59E0B]/50";
  }
}

function handleAuthSubmit(e) {
  e.preventDefault();
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;
  var errorDiv = document.getElementById("auth-error");
  var submitBtn = document.getElementById("auth-submit");
  var submitText = document.getElementById("submit-text");
  var loader = document.getElementById("submit-loader");

  errorDiv.classList.add("hidden");
  submitBtn.disabled = true;
  submitText.textContent = isLoginMode ? "Signing In..." : "Creating Account...";
  loader.classList.remove("hidden");

  setTimeout(function() {
    if (isLoginMode) {
      var user = demoUsers.find(function(u) { return u.email.toLowerCase() === email.toLowerCase(); });
      if (user) {
        currentUser = user;
        localStorage.setItem("fixtrack_user", JSON.stringify(user));
        showDashboard();
      } else {
        currentUser = {
          id: "user-" + Date.now(),
          name: email.split("@")[0],
          email: email,
          role: "customer"
        };
        localStorage.setItem("fixtrack_user", JSON.stringify(currentUser));
        showDashboard();
      }
    } else {
      var fullName = document.getElementById("fullName").value;
      var confirmPassword = document.getElementById("confirmPassword").value;

      if (password !== confirmPassword) {
        errorDiv.textContent = "Passwords do not match";
        errorDiv.classList.remove("hidden");
        submitBtn.disabled = false;
        submitText.textContent = "Create Account";
        loader.classList.add("hidden");
        return;
      }

      currentUser = {
        id: "user-" + Date.now(),
        name: fullName || email.split("@")[0],
        email: email,
        role: selectedRole
      };
      localStorage.setItem("fixtrack_user", JSON.stringify(currentUser));
      showDashboard();
    }

    submitBtn.disabled = false;
    submitText.textContent = isLoginMode ? "Sign In" : "Create Account";
    loader.classList.add("hidden");
  }, 500);
}

function handleDemoLogin(email) {
  document.getElementById("email").value = email;
  document.getElementById("password").value = "password";
  document.getElementById("auth-form").dispatchEvent(new Event("submit"));
}

function logout() {
  currentUser = null;
  localStorage.removeItem("fixtrack_user");
  document.getElementById("auth-page").classList.remove("hidden");
  document.getElementById("dashboard-container").classList.add("hidden");
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
}

// ===========================================
// DASHBOARD
// ===========================================

function showDashboard() {
  document.getElementById("auth-page").classList.add("hidden");
  document.getElementById("dashboard-container").classList.remove("hidden");

  document.getElementById("user-avatar").textContent = currentUser.name.charAt(0).toUpperCase();
  document.getElementById("user-name").textContent = currentUser.name;
  document.getElementById("user-role").textContent = currentUser.role;

  setupNavigation();

  if (currentUser.role === "customer") {
    loadCustomerDashboard();
  } else if (currentUser.role === "technician") {
    loadTechnicianDashboard();
  } else {
    loadAdminDashboard();
  }
}

function setupNavigation() {
  var navLinks = document.getElementById("nav-links");
  var links = [];

  if (currentUser.role === "customer") {
    links = [
      { id: "dashboard", label: "Dashboard", icon: "layout-dashboard" },
      { id: "tickets", label: "My Tickets", icon: "ticket" },
      { id: "new-ticket", label: "New Ticket", icon: "plus-circle" },
    ];
  } else if (currentUser.role === "technician") {
    links = [
      { id: "dashboard", label: "Dashboard", icon: "layout-dashboard" },
      { id: "repairs", label: "My Repairs", icon: "wrench" },
    ];
  } else {
    links = [
      { id: "dashboard", label: "Dashboard", icon: "layout-dashboard" },
      { id: "all-tickets", label: "All Tickets", icon: "ticket" },
      { id: "users", label: "Users", icon: "users" },
    ];
  }

  navLinks.innerHTML = links.map(function(link, index) {
    return '<li><button onclick="navigate(\'' + link.id + '\')" class="nav-link flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative w-full text-left ' + (index === 0 ? 'bg-white/5 text-white' : 'text-[#94A3B8] hover:bg-white/5 hover:text-white') + '">' + (index === 0 ? '<div class="nav-active-indicator"></div>' : '') + '<span class="' + (index === 0 ? 'text-[#F59E0B]' : '') + '">' + getIcon(link.icon) + '</span><span class="font-medium">' + link.label + '</span></button></li>';
  }).join("");
}

function navigate(page) {
  if (currentUser.role === "customer") {
    switch (page) {
      case "dashboard": loadCustomerDashboard(); break;
      case "tickets": loadCustomerDashboard(); break;
      case "new-ticket": loadNewTicketPage(); break;
    }
  } else if (currentUser.role === "technician") {
    switch (page) {
      case "dashboard": loadTechnicianDashboard(); break;
      case "repairs": loadTechnicianDashboard(); break;
    }
  } else {
    switch (page) {
      case "dashboard": loadAdminDashboard(); break;
      case "all-tickets": loadAdminDashboard(); break;
      case "users": loadAdminDashboard(); break;
    }
  }
}

// ===========================================
// CUSTOMER DASHBOARD
// ===========================================

function loadCustomerDashboard() {
  var customerTickets = tickets.filter(function(t) { return t.customerId === currentUser.id || t.customerEmail === currentUser.email; });
  var today = new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  var stats = [
    { label: "Total Tickets", value: customerTickets.length, color: "text-[#F59E0B]", bgColor: "bg-[#F59E0B]/10", icon: "ticket" },
    { label: "Pending", value: customerTickets.filter(function(t) { return t.status === "pending"; }).length, color: "text-[#F59E0B]", bgColor: "bg-[#F59E0B]/10", icon: "clock" },
    { label: "In Progress", value: customerTickets.filter(function(t) { return t.status === "in-progress"; }).length, color: "text-[#3B82F6]", bgColor: "bg-[#3B82F6]/10", icon: "wrench" },
    { label: "Completed", value: customerTickets.filter(function(t) { return t.status === "done"; }).length, color: "text-[#22C55E]", bgColor: "bg-[#22C55E]/10", icon: "check-circle" },
  ];

  var statsHtml = stats.map(function(stat) {
    return '<div class="glass-card rounded-xl p-6"><div class="flex items-center justify-between mb-4"><div class="' + stat.bgColor + ' p-3 rounded-xl"><span class="' + stat.color + '">' + getIcon(stat.icon) + '</span></div></div><p class="text-3xl font-bold text-white mb-1">' + stat.value + '</p><p class="text-[#94A3B8] text-sm">' + stat.label + '</p></div>';
  }).join("");

  var ticketsHtml = customerTickets.length === 0 
    ? '<div class="p-12 text-center">' + getIcon("ticket", "w-12 h-12 text-[#64748B] mx-auto mb-4") + '<p class="text-white font-medium mb-1">No tickets yet</p><p class="text-[#94A3B8] text-sm mb-4">Create your first repair ticket to get started</p><button onclick="navigate(\'new-ticket\')" class="liquid-glass-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-medium">' + getIcon("plus") + 'New Ticket</button></div>'
    : '<div class="overflow-x-auto"><table><thead><tr><th>Ticket ID</th><th>Device</th><th>Problem</th><th>Status</th><th>Date</th></tr></thead><tbody>' + customerTickets.map(function(ticket) {
        return '<tr><td><span class="text-[#F59E0B] font-medium">' + ticket.id + '</span></td><td class="text-white">' + ticket.device + '</td><td class="text-[#94A3B8] max-w-[200px] truncate">' + ticket.problem + '</td><td>' + getStatusBadge(ticket.status) + '</td><td class="text-[#94A3B8]">' + ticket.dateCreated + '</td></tr>';
      }).join("") + '</tbody></table></div>';

  document.getElementById("main-content").innerHTML = '<div class="p-8 relative page-transition"><div class="gradient-blob-1 -top-40 right-0 opacity-30 pointer-events-none"></div><div class="gradient-blob-2 bottom-0 left-1/4 opacity-20 pointer-events-none"></div><div class="flex items-center justify-between mb-8 relative z-10"><div><h1 class="text-3xl font-bold text-white">Hello, ' + currentUser.name.split(" ")[0] + '</h1><p class="text-[#94A3B8] mt-1 flex items-center gap-2">' + getIcon("calendar") + today + '</p></div><button onclick="navigate(\'new-ticket\')" class="liquid-glass-btn flex items-center gap-2 px-6 py-3 rounded-xl text-white font-medium">' + getIcon("plus") + 'New Ticket</button></div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 relative z-10">' + statsHtml + '</div><div class="glass-card rounded-xl overflow-hidden relative z-10"><div class="p-6 border-b border-white/10"><h2 class="text-xl font-semibold text-white">Recent Tickets</h2><p class="text-[#94A3B8] text-sm mt-1">Track your repair requests</p></div>' + ticketsHtml + '</div></div>';
}

// ===========================================
// NEW TICKET PAGE
// ===========================================

var selectedUrgency = "medium";

function loadNewTicketPage() {
  var deviceTypes = ["Smartphone", "Tablet", "Laptop", "Desktop", "Gaming Console", "Smartwatch", "Other Electronics"];

  var deviceOptions = deviceTypes.map(function(type) { return '<option value="' + type + '" class="bg-[#111827]">' + type + '</option>'; }).join("");

  document.getElementById("main-content").innerHTML = '<div class="p-8 relative min-h-screen page-transition"><div class="gradient-blob-1 -top-40 right-0 opacity-30 pointer-events-none"></div><div class="gradient-blob-2 bottom-0 left-1/4 opacity-20 pointer-events-none"></div><div class="flex items-center gap-3 mb-8 relative z-10"><div class="w-12 h-12 rounded-xl bg-[#F59E0B]/10 flex items-center justify-center">' + getIcon("wrench", "w-6 h-6 text-[#F59E0B]") + '</div><div><h1 class="text-2xl font-bold text-white">Submit New Repair Request</h1><p class="text-[#94A3B8] text-sm">Fill out the form below to submit a repair ticket</p></div></div><div class="flex gap-8 relative z-10"><div class="w-80 shrink-0 hidden lg:block"><div class="glass-card rounded-xl p-6 sticky top-8"><h3 class="text-lg font-semibold text-white mb-4">What happens next?</h3><div class="space-y-6"><div class="flex gap-4"><div class="w-10 h-10 rounded-xl bg-[#06B6D4]/10 flex items-center justify-center shrink-0">' + getIcon("clipboard-list", "w-5 h-5 text-[#06B6D4]") + '</div><div><p class="text-white font-medium">Step 1</p><p class="text-[#94A3B8] text-sm">We review your request and assess the repair needs</p></div></div><div class="flex gap-4"><div class="w-10 h-10 rounded-xl bg-[#A855F7]/10 flex items-center justify-center shrink-0">' + getIcon("user-check", "w-5 h-5 text-[#A855F7]") + '</div><div><p class="text-white font-medium">Step 2</p><p class="text-[#94A3B8] text-sm">A qualified technician gets assigned to your ticket</p></div></div><div class="flex gap-4"><div class="w-10 h-10 rounded-xl bg-[#22C55E]/10 flex items-center justify-center shrink-0">' + getIcon("settings", "w-5 h-5 text-[#22C55E]") + '</div><div><p class="text-white font-medium">Step 3</p><p class="text-[#94A3B8] text-sm">Repair begins and you receive real-time updates</p></div></div></div><div class="mt-6 pt-6 border-t border-white/10"><p class="text-xs text-[#64748B]">Average response time: <span class="text-[#F59E0B]">Under 2 hours</span></p></div></div></div><div class="flex-1 max-w-2xl"><form id="new-ticket-form" class="glass-card rounded-xl p-8"><div class="space-y-6"><div><label class="block text-sm text-[#94A3B8] mb-2">Device Type *</label><select id="deviceType" required class="glass-input w-full px-4 py-3 rounded-xl text-white focus:outline-none"><option value="" class="bg-[#111827]">Select device type</option>' + deviceOptions + '</select></div><div><label class="block text-sm text-[#94A3B8] mb-2">Device Brand / Model *</label><input type="text" id="deviceBrand" placeholder="e.g., Apple iPhone 14 Pro" required class="glass-input w-full px-4 py-3 rounded-xl text-white placeholder:text-[#64748B] focus:outline-none"></div><div><label class="block text-sm text-[#94A3B8] mb-2">Problem Description *</label><textarea id="problemDescription" placeholder="Describe the issue with your device in detail..." rows="4" required class="glass-input w-full px-4 py-3 rounded-xl text-white placeholder:text-[#64748B] focus:outline-none resize-none"></textarea></div><div><label class="block text-sm text-[#94A3B8] mb-2">Urgency Level</label><div class="flex gap-3"><button type="button" onclick="setUrgency(\'low\')" id="urgency-low" class="flex-1 py-3 rounded-xl font-medium transition-all border glass-input text-white border-white/10 hover:border-[#22C55E]/30">Low</button><button type="button" onclick="setUrgency(\'medium\')" id="urgency-medium" class="flex-1 py-3 rounded-xl font-medium transition-all border bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]/50">Medium</button><button type="button" onclick="setUrgency(\'high\')" id="urgency-high" class="flex-1 py-3 rounded-xl font-medium transition-all border glass-input text-white border-white/10 hover:border-[#EF4444]/30">High</button></div></div><button type="submit" class="liquid-glass-btn w-full py-4 rounded-xl text-white font-semibold text-lg flex items-center justify-center gap-2">Submit Repair Request</button></div></form></div></div></div>';

  document.getElementById("new-ticket-form").addEventListener("submit", handleNewTicketSubmit);
}

function setUrgency(level) {
  selectedUrgency = level;
  var levels = ["low", "medium", "high"];
  var colors = {
    low: { active: "bg-[#22C55E]/20 text-[#22C55E] border-[#22C55E]/50", inactive: "glass-input text-white border-white/10 hover:border-[#22C55E]/30" },
    medium: { active: "bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]/50", inactive: "glass-input text-white border-white/10 hover:border-[#F59E0B]/30" },
    high: { active: "bg-[#EF4444]/20 text-[#EF4444] border-[#EF4444]/50", inactive: "glass-input text-white border-white/10 hover:border-[#EF4444]/30" }
  };

  levels.forEach(function(l) {
    var btn = document.getElementById("urgency-" + l);
    btn.className = "flex-1 py-3 rounded-xl font-medium transition-all border " + (l === level ? colors[l].active : colors[l].inactive);
  });
}

function handleNewTicketSubmit(e) {
  e.preventDefault();
  var deviceType = document.getElementById("deviceType").value;
  var deviceBrand = document.getElementById("deviceBrand").value;
  var problemDescription = document.getElementById("problemDescription").value;

  var newTicket = {
    id: "TKT-" + String(tickets.length + 1).padStart(3, "0"),
    customerId: currentUser.id,
    customerName: currentUser.name,
    customerEmail: currentUser.email,
    device: deviceBrand,
    deviceType: deviceType,
    brand: deviceBrand.split(" ")[0],
    problem: problemDescription,
    status: "pending",
    urgency: selectedUrgency,
    dateCreated: new Date().toISOString().split("T")[0],
    history: [
      { id: 1, status: "created", date: new Date().toLocaleString(), note: "Ticket created by customer", icon: "create" }
    ]
  };

  tickets.unshift(newTicket);

  document.getElementById("main-content").innerHTML = '<div class="p-8 min-h-screen flex items-center justify-center relative"><div class="gradient-blob-1 -top-40 right-0 opacity-30 pointer-events-none"></div><div class="gradient-blob-2 bottom-0 left-1/4 opacity-20 pointer-events-none"></div><div class="glass-card rounded-2xl p-12 text-center relative z-10 max-w-md page-transition"><div class="w-20 h-20 rounded-full bg-[#22C55E]/20 flex items-center justify-center mx-auto mb-6">' + getIcon("check-circle", "w-10 h-10 text-[#22C55E]") + '</div><h2 class="text-2xl font-bold text-white mb-2">Ticket Submitted!</h2><p class="text-[#94A3B8]">Your repair request has been successfully submitted. Redirecting to dashboard...</p></div></div>';

  setTimeout(function() { navigate("dashboard"); }, 1500);
}

// ===========================================
// TECHNICIAN DASHBOARD
// ===========================================

function loadTechnicianDashboard() {
  var techTickets = tickets.filter(function(t) { return t.technicianId === currentUser.id || !t.technicianId; });

  var stats = [
    { label: "Total Assigned", value: techTickets.length, color: "text-[#F59E0B]", bgColor: "bg-[#F59E0B]/10", icon: "clipboard-list" },
    { label: "In Progress", value: techTickets.filter(function(t) { return t.status === "in-progress"; }).length, color: "text-[#3B82F6]", bgColor: "bg-[#3B82F6]/10", icon: "wrench" },
    { label: "Completed", value: techTickets.filter(function(t) { return t.status === "done"; }).length, color: "text-[#22C55E]", bgColor: "bg-[#22C55E]/10", icon: "check-circle" },
  ];

  var statsHtml = stats.map(function(stat) {
    return '<div class="glass-card rounded-xl p-6"><div class="flex items-center justify-between mb-4"><div class="' + stat.bgColor + ' p-3 rounded-xl"><span class="' + stat.color + '">' + getIcon(stat.icon) + '</span></div></div><p class="text-3xl font-bold text-white mb-1">' + stat.value + '</p><p class="text-[#94A3B8] text-sm">' + stat.label + '</p></div>';
  }).join("");

  document.getElementById("main-content").innerHTML = '<div class="p-8 relative min-h-screen page-transition"><div class="gradient-blob-1 -top-40 right-0 opacity-30 pointer-events-none"></div><div class="gradient-blob-2 bottom-0 left-1/4 opacity-20 pointer-events-none"></div><div class="mb-8 relative z-10"><h1 class="text-3xl font-bold text-white">Technician Dashboard</h1><p class="text-[#94A3B8] mt-1">Manage your assigned repairs</p></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 relative z-10">' + statsHtml + '</div><div class="flex gap-3 mb-6 relative z-10"><button onclick="filterTechTickets(\'all\')" id="filter-all" class="px-5 py-2.5 rounded-xl font-medium transition-all bg-[#F59E0B] text-[#0A0F1E]">All</button><button onclick="filterTechTickets(\'pending\')" id="filter-pending" class="px-5 py-2.5 rounded-xl font-medium transition-all glass-card text-[#94A3B8] hover:text-white hover:bg-white/10">Pending</button><button onclick="filterTechTickets(\'in-progress\')" id="filter-in-progress" class="px-5 py-2.5 rounded-xl font-medium transition-all glass-card text-[#94A3B8] hover:text-white hover:bg-white/10">In Progress</button><button onclick="filterTechTickets(\'done\')" id="filter-done" class="px-5 py-2.5 rounded-xl font-medium transition-all glass-card text-[#94A3B8] hover:text-white hover:bg-white/10">Completed</button></div><div id="repairs-grid" class="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">' + renderTechnicianTickets(techTickets) + '</div></div>';
}

function filterTechTickets(filter) {
  var filters = ["all", "pending", "in-progress", "done"];
  filters.forEach(function(f) {
    var btn = document.getElementById("filter-" + f);
    btn.className = f === filter ? "px-5 py-2.5 rounded-xl font-medium transition-all bg-[#F59E0B] text-[#0A0F1E]" : "px-5 py-2.5 rounded-xl font-medium transition-all glass-card text-[#94A3B8] hover:text-white hover:bg-white/10";
  });

  var techTickets = tickets.filter(function(t) { return t.technicianId === currentUser.id || !t.technicianId; });
  if (filter !== "all") {
    techTickets = techTickets.filter(function(t) { return t.status === filter; });
  }

  document.getElementById("repairs-grid").innerHTML = renderTechnicianTickets(techTickets);
}

function renderTechnicianTickets(techTickets) {
  if (techTickets.length === 0) {
    return '<div class="col-span-2 glass-card rounded-xl p-12 text-center">' + getIcon("wrench", "w-12 h-12 text-[#64748B] mx-auto mb-4") + '<p class="text-white font-medium mb-1">No repairs found</p><p class="text-[#94A3B8] text-sm">Try adjusting your filter</p></div>';
  }

  return techTickets.map(function(repair) {
    return '<div class="glass-card rounded-xl overflow-hidden urgency-' + repair.urgency + '"><div class="p-6"><div class="flex items-start justify-between mb-4"><div><span class="text-[#F59E0B] font-medium text-sm">' + repair.id + '</span><div class="flex items-center gap-2 mt-1">' + getIcon("user", "w-4 h-4 text-[#94A3B8]") + '<span class="text-white font-medium">' + repair.customerName + '</span></div></div>' + getStatusBadge(repair.status) + '</div><div class="mb-4"><p class="text-white font-medium mb-1">' + repair.device + '</p><p class="text-[#94A3B8] text-sm line-clamp-2">' + repair.problem + '</p></div><div class="flex items-center justify-between pt-4 border-t border-white/10"><div class="flex items-center gap-2 text-[#64748B] text-sm">' + getIcon("calendar", "w-4 h-4") + '<span>' + repair.dateCreated + '</span></div><button onclick="viewRepairDetails(\'' + repair.id + '\')" class="liquid-glass-btn flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium">' + getIcon("eye", "w-4 h-4") + 'View Details</button></div></div></div>';
  }).join("");
}

function viewRepairDetails(ticketId) {
  var ticket = tickets.find(function(t) { return t.id === ticketId; });
  if (!ticket) return;

  var urgencyColors = {
    low: "bg-green-500/20 text-green-400",
    medium: "bg-yellow-500/20 text-yellow-400",
    high: "bg-red-500/20 text-red-400"
  };

  var historyHtml = ticket.history.map(function(entry, index) {
    return '<div class="relative flex gap-4"><div class="w-9 h-9 rounded-full flex items-center justify-center z-10 ' + (index === ticket.history.length - 1 ? "bg-gradient-to-br from-[#06B6D4] to-[#A855F7] text-white" : "bg-[#1E293B] text-[#94A3B8] border border-white/10") + '">' + getHistoryIcon(entry.icon) + '</div><div class="flex-1 pb-2"><div class="flex items-center gap-3 mb-1"><span class="text-white font-medium capitalize">' + entry.status.replace("-", " ") + '</span><span class="text-xs text-[#64748B]">' + entry.date + '</span></div><p class="text-[#94A3B8] text-sm">' + entry.note + '</p></div></div>';
  }).join("");

  document.getElementById("main-content").innerHTML = '<div class="min-h-screen relative overflow-hidden page-transition"><div class="gradient-blob-1 -top-40 -right-40 pointer-events-none"></div><div class="gradient-blob-2 bottom-0 left-1/4 pointer-events-none"></div><div class="relative z-10 p-8"><div class="flex items-center gap-4 mb-8"><button onclick="loadTechnicianDashboard()" class="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-[#94A3B8] hover:text-white transition-colors">' + getIcon("arrow-left") + '</button><div><h1 class="text-2xl font-bold text-white flex items-center gap-3">' + getIcon("wrench", "w-6 h-6 text-[#F59E0B]") + 'Repair #' + ticket.id + '</h1><p class="text-[#94A3B8] text-sm mt-1">View and manage repair details</p></div></div><div class="flex flex-col lg:flex-row gap-6"><div class="lg:w-[55%] space-y-6"><div class="glass-card rounded-2xl p-6"><h2 class="text-lg font-semibold text-white mb-6 flex items-center gap-2">' + getIcon("file-text", "w-5 h-5 text-[#F59E0B]") + 'Ticket Information</h2><div class="grid grid-cols-2 gap-6"><div class="col-span-2 sm:col-span-1"><label class="text-xs text-[#64748B] uppercase tracking-wider">Customer</label><div class="mt-2 flex items-center gap-3"><div class="w-10 h-10 rounded-full bg-gradient-to-br from-[#06B6D4] to-[#A855F7] flex items-center justify-center text-white font-semibold">' + ticket.customerName.charAt(0) + '</div><div><p class="text-white font-medium">' + ticket.customerName + '</p><p class="text-[#64748B] text-sm">' + ticket.customerEmail + '</p></div></div></div><div class="col-span-2 sm:col-span-1"><label class="text-xs text-[#64748B] uppercase tracking-wider">Urgency Level</label><div class="mt-2"><span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ' + urgencyColors[ticket.urgency] + ' text-sm font-medium">' + getIcon("alert-triangle", "w-4 h-4") + ticket.urgency.charAt(0).toUpperCase() + ticket.urgency.slice(1) + ' Priority</span></div></div><div><label class="text-xs text-[#64748B] uppercase tracking-wider">Device</label><div class="mt-2 flex items-center gap-2 text-white">' + getIcon("smartphone", "w-4 h-4 text-[#F59E0B]") + '<span>' + ticket.device + '</span></div></div><div><label class="text-xs text-[#64748B] uppercase tracking-wider">Brand</label><p class="mt-2 text-white">' + ticket.brand + '</p></div><div><label class="text-xs text-[#64748B] uppercase tracking-wider">Date Created</label><div class="mt-2 flex items-center gap-2 text-white">' + getIcon("calendar", "w-4 h-4 text-[#F59E0B]") + '<span>' + ticket.dateCreated + '</span></div></div><div><label class="text-xs text-[#64748B] uppercase tracking-wider">Date Assigned</label><div class="mt-2 flex items-center gap-2 text-white">' + getIcon("clock", "w-4 h-4 text-[#06B6D4]") + '<span>' + (ticket.dateAssigned || "Not assigned") + '</span></div></div><div class="col-span-2"><label class="text-xs text-[#64748B] uppercase tracking-wider">Problem Description</label><p class="mt-2 text-[#94A3B8] leading-relaxed">' + ticket.problem + '</p></div></div></div><div class="glass-card rounded-2xl p-6"><h2 class="text-lg font-semibold text-white mb-6 flex items-center gap-2">' + getIcon("clock", "w-5 h-5 text-[#F59E0B]") + 'Repair History</h2><div class="relative"><div class="absolute left-[17px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#06B6D4] via-[#A855F7] to-[#F59E0B]"></div><div class="space-y-6">' + historyHtml + '</div></div></div></div><div class="lg:w-[45%]"><div class="glass-card rounded-2xl p-6 sticky top-8"><h2 class="text-lg font-semibold text-white mb-6 flex items-center gap-2">' + getIcon("wrench", "w-5 h-5 text-[#F59E0B]") + 'Update Repair</h2><div id="save-success" class="hidden mb-4 p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex items-center gap-2">' + getIcon("check-circle", "w-4 h-4") + 'Changes saved successfully!</div><div class="space-y-5"><div><label class="block text-sm text-[#94A3B8] mb-2">Status</label><select id="repair-status" class="glass-input w-full px-4 py-3 rounded-xl text-white focus:outline-none"><option value="pending" ' + (ticket.status === "pending" ? "selected" : "") + ' class="bg-[#1E293B]">Pending</option><option value="in-progress" ' + (ticket.status === "in-progress" ? "selected" : "") + ' class="bg-[#1E293B]">In Progress</option><option value="done" ' + (ticket.status === "done" ? "selected" : "") + ' class="bg-[#1E293B]">Done</option></select></div><div><label class="block text-sm text-[#94A3B8] mb-2 flex items-center gap-2">' + getIcon("message-square", "w-4 h-4") + 'Add Notes</label><textarea id="repair-notes" placeholder="Enter repair notes, updates, or observations..." rows="4" class="glass-input w-full px-4 py-3 rounded-xl text-white placeholder:text-[#64748B] focus:outline-none resize-none"></textarea></div><div><label class="block text-sm text-[#94A3B8] mb-2 flex items-center gap-2">' + getIcon("dollar-sign", "w-4 h-4") + 'Repair Cost</label><div class="relative"><span class="absolute left-4 top-1/2 -translate-y-1/2 text-[#F59E0B] font-medium">$</span><input type="number" id="repair-cost" value="' + (ticket.cost || 0) + '" placeholder="0.00" class="glass-input w-full pl-8 pr-4 py-3 rounded-xl text-white placeholder:text-[#64748B] focus:outline-none"></div></div><button onclick="saveRepairChanges(\'' + ticket.id + '\')" class="liquid-glass-btn w-full py-3.5 rounded-xl text-white font-semibold mt-4 flex items-center justify-center gap-2">Save Changes</button></div></div></div></div></div></div>';
}

function saveRepairChanges(ticketId) {
  var status = document.getElementById("repair-status").value;
  var notes = document.getElementById("repair-notes").value;
  var cost = parseFloat(document.getElementById("repair-cost").value) || 0;

  var ticket = tickets.find(function(t) { return t.id === ticketId; });
  if (ticket) {
    ticket.status = status;
    ticket.cost = cost;
    if (notes) {
      ticket.history.push({
        id: ticket.history.length + 1,
        status: status,
        date: new Date().toLocaleString(),
        note: notes,
        icon: status === "done" ? "done" : status === "in-progress" ? "progress" : "create"
      });
    }
    if (!ticket.technicianId && currentUser.role === "technician") {
      ticket.technicianId = currentUser.id;
      ticket.technicianName = currentUser.name;
      ticket.dateAssigned = new Date().toISOString().split("T")[0];
    }
  }

  document.getElementById("save-success").classList.remove("hidden");
  document.getElementById("repair-notes").value = "";
  setTimeout(function() {
    document.getElementById("save-success").classList.add("hidden");
  }, 3000);
}

// ===========================================
// ADMIN DASHBOARD
// ===========================================

function loadAdminDashboard() {
  var stats = [
    { label: "Total Users", value: users.length, icon: "users", color: "#F59E0B" },
    { label: "Total Tickets", value: tickets.length, icon: "ticket", color: "#F59E0B" },
    { label: "Completed", value: tickets.filter(function(t) { return t.status === "done"; }).length, icon: "check-circle", color: "#F59E0B" },
    { label: "Pending", value: tickets.filter(function(t) { return t.status === "pending"; }).length, icon: "clock", color: "#F59E0B" },
  ];

  var pieData = [
    { name: "Pending", value: tickets.filter(function(t) { return t.status === "pending"; }).length, color: "#F59E0B" },
    { name: "In Progress", value: tickets.filter(function(t) { return t.status === "in-progress"; }).length, color: "#3B82F6" },
    { name: "Completed", value: tickets.filter(function(t) { return t.status === "done"; }).length, color: "#22C55E" },
  ];

  var today = new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  var statsHtml = stats.map(function(stat) {
    return '<div class="glass-card rounded-2xl p-6 hover:bg-white/5 transition-all"><div class="flex items-center gap-4"><div class="w-12 h-12 rounded-xl bg-[#F59E0B]/20 flex items-center justify-center"><span class="text-[#F59E0B]">' + getIcon(stat.icon, "w-6 h-6") + '</span></div><div><p class="text-[#94A3B8] text-sm">' + stat.label + '</p><p class="text-2xl font-bold text-white">' + stat.value + '</p></div></div></div>';
  }).join("");

  var pieHtml = pieData.map(function(item) {
    return '<div class="text-center"><div class="w-16 h-16 rounded-full flex items-center justify-center mb-2" style="background: ' + item.color + '20; border: 2px solid ' + item.color + '"><span class="text-xl font-bold" style="color: ' + item.color + '">' + item.value + '</span></div><p class="text-[#94A3B8] text-sm">' + item.name + '</p></div>';
  }).join("");

  var ticketsHtml = tickets.map(function(ticket) {
    return '<tr><td class="text-[#F59E0B] font-medium">' + ticket.id + '</td><td class="text-white">' + ticket.customerName + '</td><td class="text-[#94A3B8]">' + ticket.device + '</td><td class="text-[#94A3B8]">' + (ticket.technicianName || "Unassigned") + '</td><td><select onchange="updateTicketStatus(\'' + ticket.id + '\', this.value)" class="appearance-none ' + getStatusClass(ticket.status) + ' px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer bg-transparent focus:outline-none"><option value="pending" ' + (ticket.status === "pending" ? "selected" : "") + ' class="bg-[#111827] text-white">Pending</option><option value="in-progress" ' + (ticket.status === "in-progress" ? "selected" : "") + ' class="bg-[#111827] text-white">In Progress</option><option value="done" ' + (ticket.status === "done" ? "selected" : "") + ' class="bg-[#111827] text-white">Done</option></select></td><td class="text-[#94A3B8]">' + ticket.dateCreated + '</td></tr>';
  }).join("");

  var usersHtml = users.map(function(user) {
    return '<tr id="user-row-' + user.id + '"><td class="text-white font-medium">' + user.name + '</td><td class="text-[#94A3B8]">' + user.email + '</td><td><span class="px-3 py-1 rounded-full text-xs font-medium role-' + user.role.toLowerCase() + '">' + user.role + '</span></td><td><button onclick="deleteUser(' + user.id + ')" class="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all">' + getIcon("trash-2", "w-4 h-4") + '</button></td></tr>';
  }).join("");

  document.getElementById("main-content").innerHTML = '<div class="min-h-screen bg-[#0A0F1E] relative overflow-hidden page-transition"><div class="gradient-blob-1 -top-64 -right-64 opacity-50"></div><div class="gradient-blob-2 top-1/2 -left-64 opacity-50"></div><div class="gradient-blob-3 bottom-0 right-1/4 opacity-30"></div><div class="relative z-10 p-8"><div class="mb-8"><h1 class="text-3xl font-bold text-white mb-1">Admin Dashboard</h1><p class="text-[#94A3B8]">' + today + '</p></div><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">' + statsHtml + '</div><div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8"><div class="glass-card rounded-2xl p-6"><h2 class="text-lg font-semibold text-white mb-6">Tickets by Status</h2><div class="flex items-center justify-center gap-8">' + pieHtml + '</div></div><div class="glass-card rounded-2xl p-6"><h2 class="text-lg font-semibold text-white mb-6">Quick Stats</h2><div class="space-y-4"><div class="flex justify-between items-center"><span class="text-[#94A3B8]">Avg Resolution Time</span><span class="text-white font-medium">2.5 days</span></div><div class="flex justify-between items-center"><span class="text-[#94A3B8]">Customer Satisfaction</span><span class="text-white font-medium">4.9/5.0</span></div><div class="flex justify-between items-center"><span class="text-[#94A3B8]">Active Technicians</span><span class="text-white font-medium">' + users.filter(function(u) { return u.role === "Technician"; }).length + '</span></div></div></div></div><div class="glass-card rounded-2xl p-6 mb-8"><h2 class="text-lg font-semibold text-white mb-6">All Tickets</h2><div class="overflow-x-auto"><table><thead><tr><th>ID</th><th>Customer</th><th>Device</th><th>Technician</th><th>Status</th><th>Date</th></tr></thead><tbody>' + ticketsHtml + '</tbody></table></div></div><div class="glass-card rounded-2xl p-6"><h2 class="text-lg font-semibold text-white mb-6">Users Management</h2><div class="overflow-x-auto"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr></thead><tbody id="users-table">' + usersHtml + '</tbody></table></div></div></div></div>';
}

function updateTicketStatus(ticketId, newStatus) {
  var ticket = tickets.find(function(t) { return t.id === ticketId; });
  if (ticket) {
    ticket.status = newStatus;
    ticket.history.push({
      id: ticket.history.length + 1,
      status: newStatus,
      date: new Date().toLocaleString(),
      note: "Status updated to " + newStatus + " by admin",
      icon: newStatus === "done" ? "done" : newStatus === "in-progress" ? "progress" : "create"
    });
  }
}

function deleteUser(userId) {
  var row = document.getElementById("user-row-" + userId);
  if (row) {
    row.remove();
  }
}

// ===========================================
// HELPER FUNCTIONS
// ===========================================

function getStatusBadge(status) {
  var statusMap = {
    pending: { text: "Pending", cls: "status-pending" },
    "in-progress": { text: "In Progress", cls: "status-in-progress" },
    done: { text: "Completed", cls: "status-done" }
  };
  var s = statusMap[status] || statusMap.pending;
  return '<span class="' + s.cls + ' px-3 py-1 rounded-full text-xs font-medium">' + s.text + '</span>';
}

function getStatusClass(status) {
  var statusMap = {
    pending: "status-pending",
    "in-progress": "status-in-progress",
    done: "status-done"
  };
  return statusMap[status] || statusMap.pending;
}

function getHistoryIcon(iconType) {
  var iconMap = {
    create: "file-text",
    assign: "user",
    progress: "wrench",
    done: "check-circle"
  };
  return getIcon(iconMap[iconType] || "clock", "w-4 h-4");
}

function getIcon(name, className) {
  className = className || "w-5 h-5";
  var icons = {
    "layout-dashboard": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>',
    "ticket": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"/></svg>',
    "plus-circle": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
    "plus": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>',
    "wrench": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',
    "users": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',
    "clock": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
    "check-circle": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
    "calendar": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>',
    "eye": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>',
    "user": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>',
    "clipboard-list": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>',
    "user-check": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 11l2 2 4-4"/></svg>',
    "settings": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',
    "arrow-left": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>',
    "file-text": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>',
    "alert-triangle": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>',
    "smartphone": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>',
    "message-square": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>',
    "dollar-sign": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
    "trash-2": '<svg class="' + className + '" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>',
  };
  return icons[name] || icons["clock"];
}
