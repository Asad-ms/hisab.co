const orders = [
  {
    id: "HIS-1024",
    customer: "Ayesha Khan",
    handle: "@ayesha.shop",
    phone: "9876543210",
    channel: "Instagram",
    product: "Cotton Kurti Set",
    quantity: 2,
    total: 2598,
    payment: "Paid",
    status: "Packed",
    city: "Mumbai",
    date: "Jul 2",
    due: "Jul 3",
    address: "Flat 204, Rose Apartments, MG Road, Mumbai",
    notes: "Size M, teal color"
  },
  {
    id: "HIS-1023",
    customer: "Riya Mehta",
    handle: "@riya.bakes",
    phone: "9988776655",
    channel: "WhatsApp",
    product: "Mini Cake Box",
    quantity: 4,
    total: 1800,
    payment: "Cash on Delivery",
    status: "Shipped",
    city: "Pune",
    date: "Jul 2",
    due: "Jul 4",
    address: "House 18, Lane 4, Koregaon Park, Pune",
    notes: "Eggless assorted box"
  },
  {
    id: "HIS-1022",
    customer: "Nida Rahman",
    handle: "@nida.modest",
    phone: "9123456780",
    channel: "Instagram",
    product: "Embroidered Abaya",
    quantity: 1,
    total: 3299,
    payment: "Pending",
    status: "Pending Payment",
    city: "Hyderabad",
    date: "Jul 1",
    due: "Jul 2",
    address: "Plot 42, Banjara Hills, Hyderabad",
    notes: "Confirm sleeve length"
  },
  {
    id: "HIS-1021",
    customer: "Kavya Shah",
    handle: "@kavya.home",
    phone: "9000011111",
    channel: "WhatsApp",
    product: "Handmade Gift Hamper",
    quantity: 3,
    total: 4500,
    payment: "Paid",
    status: "Delivered",
    city: "Ahmedabad",
    date: "Jun 30",
    due: "Jul 1",
    address: "12 Sunrise Society, Navrangpura, Ahmedabad",
    notes: "Gift wrap each hamper"
  },
  {
    id: "HIS-1020",
    customer: "Sana Ali",
    handle: "@sana.styles",
    phone: "9012345678",
    channel: "Instagram",
    product: "Linen Co-ord Set",
    quantity: 1,
    total: 2199,
    payment: "Paid",
    status: "New",
    city: "Delhi",
    date: "Jun 30",
    due: "Jul 3",
    address: "B-22, Lajpat Nagar, Delhi",
    notes: "Prefer evening delivery"
  },
  {
    id: "HIS-1019",
    customer: "Meera Joshi",
    handle: "@meera.crafts",
    phone: "9090909090",
    channel: "WhatsApp",
    product: "Resin Nameplate",
    quantity: 1,
    total: 1599,
    payment: "Pending",
    status: "New",
    city: "Jaipur",
    date: "Jun 29",
    due: "Jul 5",
    address: "C-8, Vaishali Nagar, Jaipur",
    notes: "Name: The Joshis"
  }
];

const customers = [
  { name: "Ayesha Khan", handle: "@ayesha.shop", phone: "9876543210", city: "Mumbai", orders: 8, value: 18450, last: "Jul 2" },
  { name: "Riya Mehta", handle: "@riya.bakes", phone: "9988776655", city: "Pune", orders: 5, value: 9200, last: "Jul 2" },
  { name: "Nida Rahman", handle: "@nida.modest", phone: "9123456780", city: "Hyderabad", orders: 11, value: 36400, last: "Jul 1" },
  { name: "Kavya Shah", handle: "@kavya.home", phone: "9000011111", city: "Ahmedabad", orders: 4, value: 11250, last: "Jun 30" },
  { name: "Sana Ali", handle: "@sana.styles", phone: "9012345678", city: "Delhi", orders: 6, value: 14950, last: "Jun 30" }
];

const metrics = [
  { label: "Total Orders", value: "128", change: "+18 this week", tone: "is-positive" },
  { label: "Revenue", value: "₹82.4k", change: "+12.5% vs last week", tone: "is-positive" },
  { label: "Pending Payments", value: "₹11.2k", change: "6 orders need follow-up", tone: "is-warning" },
  { label: "Repeat Customers", value: "42%", change: "+8% this month", tone: "is-positive" }
];

const pageTitle = document.querySelector("[data-page-title]");
const views = Array.from(document.querySelectorAll("[data-view]"));
const navButtons = Array.from(document.querySelectorAll("[data-view-target]"));
const sidebar = document.querySelector("[data-sidebar]");
const overlay = document.querySelector("[data-overlay]");
const openSidebarButton = document.querySelector("[data-open-sidebar]");
const closeSidebarButton = document.querySelector("[data-close-sidebar]");
const orderSearch = document.querySelector("[data-order-search]");
const statusFilter = document.querySelector("[data-status-filter]");
const channelFilter = document.querySelector("[data-channel-filter]");
const customerSearch = document.querySelector("[data-customer-search]");
const paymentFilter = document.querySelector("[data-payment-filter]");
const modal = document.querySelector("[data-order-modal]");
const modalOrderId = document.querySelector("[data-modal-order-id]");
const modalBody = document.querySelector("[data-modal-body]");
const modalClose = document.querySelector("[data-modal-close]");

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function badgeClass(value) {
  return value.toLowerCase().replaceAll(" ", "-").replace("cash-on-delivery", "cod").replace("pending-payment", "pending");
}

function initials(name) {
  return name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}

function metricCardTemplate(metric) {
  return `
    <article class="metric-card ${metric.tone}">
      <span>${escapeHtml(metric.label)}</span>
      <strong>${escapeHtml(metric.value)}</strong>
      <small>${escapeHtml(metric.change)}</small>
    </article>
  `;
}

function orderRowTemplate(order, compact = false) {
  const cells = compact ? `
    <td>
      <div class="order-cell">
        <span class="avatar">${escapeHtml(initials(order.customer))}</span>
        <div>
          <strong>${escapeHtml(order.id)}</strong>
          <small>${escapeHtml(order.product)}</small>
        </div>
      </div>
    </td>
    <td>${escapeHtml(order.customer)}</td>
    <td>${escapeHtml(order.channel)}</td>
    <td><span class="badge ${badgeClass(order.status)}">${escapeHtml(order.status)}</span></td>
    <td>${money.format(order.total)}</td>
  ` : `
    <td><strong>${escapeHtml(order.id)}</strong><span class="subtext">${escapeHtml(order.date)}</span></td>
    <td>
      <div class="customer-cell">
        <span class="avatar blue">${escapeHtml(initials(order.customer))}</span>
        <div>
          <strong>${escapeHtml(order.customer)}</strong>
          <small>${escapeHtml(order.handle)}</small>
        </div>
      </div>
    </td>
    <td>${escapeHtml(order.product)}<span class="subtext">Qty ${escapeHtml(order.quantity)}</span></td>
    <td>${escapeHtml(order.channel)}</td>
    <td><span class="badge ${badgeClass(order.payment)}">${escapeHtml(order.payment)}</span></td>
    <td><span class="badge ${badgeClass(order.status)}">${escapeHtml(order.status)}</span></td>
    <td>${money.format(order.total)}</td>
  `;

  return `
    <tr>
      ${cells}
      <td><button class="row-button" type="button" data-open-order="${escapeHtml(order.id)}">Details</button></td>
    </tr>
  `;
}

function paymentRowTemplate(order) {
  return `
    <tr>
      <td><strong>${escapeHtml(order.id)}</strong><span class="subtext">${escapeHtml(order.product)}</span></td>
      <td>${escapeHtml(order.customer)}</td>
      <td>${escapeHtml(order.payment === "Cash on Delivery" ? "COD" : "UPI / Bank")}</td>
      <td><span class="badge ${badgeClass(order.payment)}">${escapeHtml(order.payment)}</span></td>
      <td>${money.format(order.total)}</td>
      <td>${escapeHtml(order.due)}</td>
    </tr>
  `;
}

function customerRowTemplate(customer) {
  return `
    <tr>
      <td>
        <div class="customer-cell">
          <span class="avatar coral">${escapeHtml(initials(customer.name))}</span>
          <div>
            <strong>${escapeHtml(customer.name)}</strong>
            <small>${escapeHtml(customer.handle)}</small>
          </div>
        </div>
      </td>
      <td>${escapeHtml(customer.phone)}</td>
      <td>${escapeHtml(customer.city)}</td>
      <td>${escapeHtml(customer.orders)}</td>
      <td>${money.format(customer.value)}</td>
      <td>${escapeHtml(customer.last)}</td>
    </tr>
  `;
}

function renderMetrics() {
  document.querySelector("[data-metrics]").innerHTML = metrics.map(metricCardTemplate).join("");

  const paidTotal = orders.filter((order) => order.payment === "Paid").reduce((sum, order) => sum + order.total, 0);
  const pendingTotal = orders.filter((order) => order.payment === "Pending").reduce((sum, order) => sum + order.total, 0);
  const codTotal = orders.filter((order) => order.payment === "Cash on Delivery").reduce((sum, order) => sum + order.total, 0);
  const paymentMetrics = [
    { label: "Collected", value: money.format(paidTotal), change: "Paid orders", tone: "is-positive" },
    { label: "Pending", value: money.format(pendingTotal), change: "Needs follow-up", tone: "is-warning" },
    { label: "COD", value: money.format(codTotal), change: "Collect on delivery", tone: "is-warning" },
    { label: "Total Tracked", value: money.format(paidTotal + pendingTotal + codTotal), change: "All payments", tone: "is-positive" }
  ];
  document.querySelector("[data-payment-metrics]").innerHTML = paymentMetrics.map(metricCardTemplate).join("");
}

function renderOrders() {
  const query = orderSearch.value.trim().toLowerCase();
  const status = statusFilter.value;
  const channel = channelFilter.value;
  const filtered = orders.filter((order) => {
    const haystack = `${order.id} ${order.customer} ${order.handle} ${order.product}`.toLowerCase();
    return haystack.includes(query)
      && (status === "all" || order.status === status)
      && (channel === "all" || order.channel === channel);
  });

  document.querySelector("[data-orders-table]").innerHTML = filtered.map((order) => orderRowTemplate(order)).join("");
  document.querySelector("[data-orders-empty]").hidden = filtered.length > 0;
}

function renderRecentOrders() {
  document.querySelector("[data-recent-orders]").innerHTML = orders.slice(0, 4).map((order) => orderRowTemplate(order, true)).join("");
}

function renderCustomers() {
  const query = customerSearch.value.trim().toLowerCase();
  const filtered = customers.filter((customer) => `${customer.name} ${customer.handle} ${customer.city}`.toLowerCase().includes(query));

  document.querySelector("[data-customers-table]").innerHTML = filtered.map(customerRowTemplate).join("");
  document.querySelector("[data-customer-cards]").innerHTML = customers.slice(0, 4).map((customer) => `
    <article class="customer-card">
      <span class="avatar amber">${escapeHtml(initials(customer.name))}</span>
      <div>
        <strong>${escapeHtml(customer.name)}</strong>
        <span>${escapeHtml(customer.handle)}</span>
      </div>
      <div class="customer-meta">
        <span>${escapeHtml(customer.orders)} orders</span>
        <span>${money.format(customer.value)}</span>
      </div>
    </article>
  `).join("");
}

function renderPayments() {
  const filter = paymentFilter.value;
  const filtered = orders.filter((order) => filter === "all" || order.payment === filter);
  document.querySelector("[data-payments-table]").innerHTML = filtered.map(paymentRowTemplate).join("");
}

function renderAnalyticsLists() {
  const topProducts = [
    { name: "Cotton Kurti Set", units: 28, percent: 92 },
    { name: "Embroidered Abaya", units: 19, percent: 74 },
    { name: "Mini Cake Box", units: 17, percent: 66 },
    { name: "Gift Hamper", units: 13, percent: 52 }
  ];

  document.querySelector("[data-top-products]").innerHTML = topProducts.map((product) => `
    <div class="top-product">
      <div class="top-product-row">
        <strong>${escapeHtml(product.name)}</strong>
        <span>${escapeHtml(product.units)} units</span>
      </div>
      <div class="bar"><span style="width: ${product.percent}%"></span></div>
    </div>
  `).join("");

  const insights = [
    { title: "Best channel", detail: "Instagram is driving 61% of current order value." },
    { title: "Follow-up queue", detail: "2 pending payments should be followed up before dispatch." },
    { title: "Delivery focus", detail: "3 orders are due in the next 48 hours." },
    { title: "Customer signal", detail: "Repeat customers account for 42% of weekly revenue." }
  ];

  document.querySelector("[data-insights]").innerHTML = insights.map((insight) => `
    <article class="insight-card">
      <strong>${escapeHtml(insight.title)}</strong>
      <p>${escapeHtml(insight.detail)}</p>
    </article>
  `).join("");
}

function openOrderModal(orderId) {
  const order = orders.find((item) => item.id === orderId);

  if (!order) {
    return;
  }

  modalOrderId.textContent = order.id;
  modalBody.innerHTML = `
    <div class="detail-grid">
      <div class="detail-item"><span>Customer</span><strong>${escapeHtml(order.customer)}</strong></div>
      <div class="detail-item"><span>Social Handle</span><strong>${escapeHtml(order.handle)}</strong></div>
      <div class="detail-item"><span>Phone</span><strong>${escapeHtml(order.phone)}</strong></div>
      <div class="detail-item"><span>Channel</span><strong>${escapeHtml(order.channel)}</strong></div>
      <div class="detail-item"><span>Product</span><strong>${escapeHtml(order.product)}</strong></div>
      <div class="detail-item"><span>Quantity</span><strong>${escapeHtml(order.quantity)}</strong></div>
      <div class="detail-item"><span>Payment</span><strong>${escapeHtml(order.payment)}</strong></div>
      <div class="detail-item"><span>Status</span><strong>${escapeHtml(order.status)}</strong></div>
      <div class="detail-item"><span>Total</span><strong>${money.format(order.total)}</strong></div>
      <div class="detail-item"><span>Due Date</span><strong>${escapeHtml(order.due)}</strong></div>
      <div class="detail-item"><span>Address</span><strong>${escapeHtml(order.address)}</strong></div>
      <div class="detail-item"><span>Notes</span><strong>${escapeHtml(order.notes)}</strong></div>
    </div>
  `;

  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    modal.setAttribute("open", "");
  }
}

function closeOrderModal() {
  if (typeof modal.close === "function") {
    modal.close();
  } else {
    modal.removeAttribute("open");
  }
}

function setView(viewId) {
  views.forEach((view) => {
    view.classList.toggle("is-active", view.id === viewId);
    if (view.id === viewId) {
      pageTitle.textContent = view.dataset.title;
    }
  });

  navButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.viewTarget === viewId);
  });

  closeSidebar();
}

function openSidebar() {
  sidebar.classList.add("is-open");
  overlay.classList.add("is-open");
}

function closeSidebar() {
  sidebar.classList.remove("is-open");
  overlay.classList.remove("is-open");
}

function fallbackChart(canvas, message) {
  const box = canvas.closest(".chart-box");
  box.innerHTML = `<div class="chart-fallback">${escapeHtml(message)}</div>`;
}

function buildCharts() {
  const chartAvailable = typeof Chart !== "undefined";

  if (!chartAvailable) {
    document.querySelectorAll("canvas").forEach((canvas) => fallbackChart(canvas, "Chart.js is required to render this chart."));
    return;
  }

  Chart.defaults.font.family = "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif";
  Chart.defaults.color = "#667085";

  new Chart(document.querySelector("#salesChart"), {
    type: "line",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      datasets: [{
        label: "Revenue",
        data: [8200, 9600, 7400, 12800, 15400, 18200, 12800],
        borderColor: "#0f8f6e",
        backgroundColor: "rgba(15, 143, 110, 0.12)",
        borderWidth: 3,
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, ticks: { callback: (value) => `₹${value / 1000}k` } } }
    }
  });

  new Chart(document.querySelector("#statusChart"), {
    type: "doughnut",
    data: {
      labels: ["New", "Packed", "Shipped", "Delivered", "Pending"],
      datasets: [{
        data: [18, 24, 22, 46, 18],
        backgroundColor: ["#0f8f6e", "#4568dc", "#ff725e", "#07644f", "#f2b84b"],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom" } },
      cutout: "66%"
    }
  });

  new Chart(document.querySelector("#channelChart"), {
    type: "bar",
    data: {
      labels: ["Orders", "Revenue", "Repeat Buyers", "Pending"],
      datasets: [
        { label: "Instagram", data: [78, 54, 28, 6], backgroundColor: "#0f8f6e", borderRadius: 10 },
        { label: "WhatsApp", data: [50, 34, 18, 4], backgroundColor: "#4568dc", borderRadius: 10 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom" } },
      scales: { y: { beginAtZero: true } }
    }
  });
}

function loadChartJs() {
  if (typeof Chart !== "undefined") {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const timeout = window.setTimeout(() => {
      script.remove();
      reject(new Error("Chart.js load timed out"));
    }, 4500);

    script.src = "https://cdn.jsdelivr.net/npm/chart.js";
    script.async = true;
    script.onload = () => {
      window.clearTimeout(timeout);
      resolve();
    };
    script.onerror = () => {
      window.clearTimeout(timeout);
      reject(new Error("Chart.js could not load"));
    };

    document.head.appendChild(script);
  });
}

function bindReactiveControl(control, handler) {
  ["input", "change", "keyup"].forEach((eventName) => {
    control.addEventListener(eventName, handler);
  });
}

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view-target]");
  const orderButton = event.target.closest("[data-open-order]");

  if (viewButton) {
    setView(viewButton.dataset.viewTarget);
  }

  if (orderButton) {
    openOrderModal(orderButton.dataset.openOrder);
  }
});

openSidebarButton.addEventListener("click", openSidebar);
closeSidebarButton.addEventListener("click", closeSidebar);
overlay.addEventListener("click", closeSidebar);
modalClose.addEventListener("click", closeOrderModal);
bindReactiveControl(orderSearch, renderOrders);
bindReactiveControl(statusFilter, renderOrders);
bindReactiveControl(channelFilter, renderOrders);
bindReactiveControl(customerSearch, renderCustomers);
bindReactiveControl(paymentFilter, renderPayments);

renderMetrics();
renderRecentOrders();
renderOrders();
renderCustomers();
renderPayments();
renderAnalyticsLists();
loadChartJs().then(buildCharts).catch(() => {
  document.querySelectorAll("canvas").forEach((canvas) => fallbackChart(canvas, "Chart.js is required to render this chart."));
});
