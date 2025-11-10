// ملف script.js
document.getElementById("hostForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  const data = Object.fromEntries(formData.entries());
  data.amenities = data.amenities.split("،").map(item => item.trim());

  // إرسال البيانات إلى API أو Firebase
  fetch("https://api.veloria.sa/host-signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  .then(res => res.ok ? alert("تم التسجيل بنجاح!") : alert("حدث خطأ أثناء التسجيل"))
  .catch(() => alert("تعذر الاتصال بالخادم"));
});
// ملف dashboard.js
function editProfile() {
  alert("سيتم فتح نموذج تعديل البيانات قريبًا");
}

function toggleForm() {
  const form = document.getElementById("addPropertyForm");
  form.style.display = form.style.display === "none" ? "block" : "none";
}

document.getElementById("addPropertyForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  const data = Object.fromEntries(formData.entries());
  data.amenities = data.amenities.split("،").map(item => item.trim());

  fetch("https://api.veloria.sa/add-property", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  .then(res => res.ok ? alert("تم إضافة العقار بنجاح!") : alert("حدث خطأ أثناء الإضافة"))
  .catch(() => alert("تعذر الاتصال بالخادم"));
});
// ملف bookings.js
document.addEventListener("DOMContentLoaded", () => {
  // مثال بيانات وهمية - يمكن استبدالها بـ fetch من API أو Firebase
  const bookings = [
    { guest: "محمد العتيبي", from: "1 ديسمبر", to: "5 ديسمبر", status: "مؤكد" },
    { guest: "نورة الزهراني", from: "10 ديسمبر", to: "12 ديسمبر", status: "بانتظار" }
  ];

  const reviews = [
    { stars: 5, comment: "إقامة ممتازة، كل شيء راقٍ ونظيف", guest: "محمد" },
    { stars: 4, comment: "الموقع رائع لكن الإنترنت ضعيف قليلاً", guest: "نورة" }
  ];

  const bookingList = document.getElementById("bookingList");
  const reviewList = document.getElementById("reviewList");

  bookingList.innerHTML = bookings.map(b =>
    `<li>ضيف: ${b.guest} – من ${b.from} إلى ${b.to} – الحالة: ${b.status}</li>`
  ).join("");

  reviewList.innerHTML = reviews.map(r =>
    `<li>${"⭐️".repeat(r.stars)} – "${r.comment}" – ${r.guest}</li>`
  ).join("");
});
// ملف edit.js
document.getElementById("editPropertyForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  const data = Object.fromEntries(formData.entries());
  data.amenities = data.amenities.split("،").map(item => item.trim());

  fetch("https://api.veloria.sa/update-property/001", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  .then(res => res.ok ? alert("تم حفظ التعديلات بنجاح!") : alert("حدث خطأ أثناء الحفظ"))
  .catch(() => alert("تعذر الاتصال بالخادم"));
});
// ملف stats.js
document.addEventListener("DOMContentLoaded", () => {
  // يمكن لاحقًا استبدال هذه القيم بـ fetch من API أو Firebase
  console.log("إحصائيات العقار جاهزة للعرض");
});
// ملف preview.js
function bookNow() {
  alert("سيتم تحويلك إلى صفحة الحجز قريبًا");
  // يمكن لاحقًا ربطه بـ /booking?id=001 أو فتح نموذج حجز مباشر
}
// ملف booking.js
document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  const data = Object.fromEntries(formData.entries());

  // حساب عدد الليالي
  const start = new Date(data.start_date);
  const end = new Date(data.end_date);
  const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  const pricePerNight = 1750;
  data.total_price = nights * pricePerNight;

  // إرسال البيانات إلى API الحجز
  fetch("https://api.veloria.sa/book-property", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  .then(res => res.ok ? alert(`تم الحجز بنجاح! المبلغ الإجمالي: ${data.total_price} ر.س`) : alert("حدث خطأ أثناء الحجز"))
  .catch(() => alert("تعذر الاتصال بالخادم"));
});
fetch("https://api.veloria.sa/pay", {
  method: "POST",
  body: JSON.stringify({
    amount: data.total_price,
    method: data.payment_method,
    booking_id: "auto-generated"
  })
});
<p>رقم الحجز: <strong>#VEL-2025-001</strong></p>
<p>تاريخ الحجز: <strong>5 نوفمبر 2025</strong></p>
<p>الضريبة (15%): <strong>1,050 ر.س</strong></p>
<p>الإجمالي شامل الضريبة: <strong>8,050 ر.س</strong></p>
document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  const data = Object.fromEntries(formData.entries());
  data.total_price = calculateTotal(data.start_date, data.end_date);
  saveBooking(data);
});
async function sendInvoiceEmail(data) {
  await fetch("https://api.veloria.sa/send-invoice", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      to: data.email,
      subject: "تأكيد الحجز - فيلوريا",
      html: `
        <h2>فاتورة الحجز</h2>
        <p>الضيف: ${data.full_name}</p>
        <p>العقار: فيلا الظلال الراقية</p>
        <p>الفترة: ${data.start_date} إلى ${data.end_date}</p>
        <p>عدد الليالي: ${data.nights}</p>
        <p>المبلغ الإجمالي: ${data.total_price} ر.س</p>
        <p>طريقة الدفع: ${data.payment_method}</p>
      `
    })
  });
}
import { getFirestore, doc, getDoc } from "firebase/firestore";

const db = getFirestore();
const ref = doc(db, "statistics", "001");

getDoc(ref).then(snapshot => {
  const stats = snapshot.data();
  renderCharts(stats);
});
import { getFirestore, doc, getDoc } from "firebase/firestore";
const db = getFirestore();
const ref = doc(db, "statistics", "001");

getDoc(ref).then(snapshot => {
  const stats = snapshot.data();
  // استخدم stats.occupancy_rate و stats.monthly_earnings في الرسوم البيانية
});
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

document.getElementById("bookingForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  const data = Object.fromEntries(formData.entries());

  const start = new Date(data.start_date);
  const end = new Date(data.end_date);
  const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  const pricePerNight = 1750;
  data.nights = nights;
  data.total_price = nights * pricePerNight;

  try {
    await addDoc(collection(db, "bookings"), data);
    localStorage.setItem("bookingData", JSON.stringify(data));
    window.location.href = "confirmation.html";
  } catch (error) {
    alert("تعذر حفظ الحجز");
  }
});
import { collection, addDoc } from "firebase/firestore";

const docRef = await addDoc(collection(db, "bookings"), data);
const bookingId = docRef.id; // رقم الحجز الحقيقي من Firebase

data.booking_id = bookingId;
localStorage.setItem("bookingData", JSON.stringify(data));
window.location.href = "confirmation.html";
<p><span>رقم الحجز:</span> ${data.booking_id}</p>
await fetch("https://api.veloria.sa/send-invoice", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    to: data.email,
    subject: "تأكيد الحجز - فيلوريا",
    html: `
      <h2>فاتورة الحجز</h2>
      <p>الضيف: ${data.full_name}</p>
      <p>رقم الحجز: ${data.booking_id}</p>
      <p>الفترة: ${data.start_date} إلى ${data.end_date}</p>
      <p>المبلغ الإجمالي: ${data.total_price} ر.س</p>
    `
  })
});
import { getFirestore, doc, updateDoc } from "firebase/firestore";
const db = getFirestore();

async function cancelBooking(id) {
  const ref = doc(db, "bookings", id);
  await updateDoc(ref, { status: "ملغي" });
  alert("تم إلغاء الحجز بنجاح");
  location.reload();
}
document.getElementById("filterStatus").addEventListener("change", async function() {
  const selected = this.value;
  const q = selected === "all"
    ? query(collection(db, "bookings"), where("email", "==", userEmail))
    : query(collection(db, "bookings"), where("email", "==", userEmail), where("status", "==", selected));

  const snapshot = await getDocs(q);
  renderBookings(snapshot);
});
import { getFirestore, doc, updateDoc } from "firebase/firestore";
const db = getFirestore();
const bookingId = localStorage.getItem("editBookingId");

document.getElementById("editBookingForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(this).entries());
  const ref = doc(db, "bookings", bookingId);
  await updateDoc(ref, data);
  alert("تم حفظ التعديلات");
});
await fetch("https://api.veloria.sa/send-notification", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    to: "host@veloria.sa",
    subject: "تم تعديل حجز",
    html: `
      <p>تم تعديل الحجز رقم: ${bookingId}</p>
      <p>الضيف: ${data.full_name}</p>
      <p>الفترة الجديدة: ${data.start_date} إلى ${data.end_date}</p>
    `
  })
});
async function approveChange(id) {
  const ref = doc(db, "bookings", id);
  await updateDoc(ref, {
    start_date: "2025-12-10",
    end_date: "2025-12-15",
    status: "مؤكد"
  });
  alert("تم قبول التعديل");
}
import { getFirestore, collection, addDoc } from "firebase/firestore";
const db = getFirestore();

document.getElementById("editRequestForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(this).entries());
  data.status = "بانتظار موافقة المضيف";

  await addDoc(collection(db, "edit_requests"), data);
  alert("تم إرسال طلب التعديل بنجاح");
});
import { getFirestore, collection, getDocs } from "firebase/firestore";
const db = getFirestore();

const snapshot = await getDocs(collection(db, "edit_requests"));
const container = document.getElementById("editRequests");

snapshot.forEach(doc => {
  const r = doc.data();
  container.innerHTML += `
    <div class="request">
      <p>طلب تعديل للحجز رقم: ${r.booking_id}</p>
      <p>من ${r.new_start_date} إلى ${r.new_end_date}</p>
      <p>عدد الضيوف: ${r.new_guests}</p>
      <p>طريقة الدفع: ${r.new_payment_method}</p>
      <button onclick="approveEdit('${doc.id}', '${r.booking_id}')">✅ قبول</button>
      <button onclick="rejectEdit('${doc.id}')">❌ رفض</button>
    </div>
  `;
});
import { doc, deleteDoc, updateDoc } from "firebase/firestore";

async function approveEdit(requestId, bookingId) {
  const requestRef = doc(db, "edit_requests", requestId);
  const bookingRef = doc(db, "bookings", bookingId);

  const requestData = (await getDoc(requestRef)).data();
  await updateDoc(bookingRef, {
    start_date: requestData.new_start_date,
    end_date: requestData.new_end_date,
    guests: requestData.new_guests,
    payment_method: requestData.new_payment_method
  });

  await deleteDoc(requestRef);
  alert("تم قبول التعديل وتحديث الحجز");
}

async function rejectEdit(requestId) {
  await deleteDoc(doc(db, "edit_requests", requestId));
  alert("تم رفض طلب التعديل");
}
import { getFirestore, collection, query, where, getDocs } from "firebase/firestore";
const db = getFirestore();
const hostId = "host_123"; // معرف المضيف

async function loadRequests(propertyId = "all") {
  let q = collection(db, "edit_requests");
  if (propertyId !== "all") {
    q = query(q, where("property_id", "==", propertyId));
  }
  const snapshot = await getDocs(q);
  const container = document.getElementById("editRequests");
  container.innerHTML = "";

  snapshot.forEach(doc => {
    const r = doc.data();
    container.innerHTML += `
      <div class="request">
        <p>طلب تعديل للحجز رقم: ${r.booking_id}</p>
        <p>العقار: ${r.property_id}</p>
        <p>من ${r.new_start_date} إلى ${r.new_end_date}</p>
        <button onclick="approveEdit('${doc.id}', '${r.booking_id}')">✅ قبول</button>
        <button onclick="rejectEdit('${doc.id}')">❌ رفض</button>
      </div>
    `;
  });
}

document.getElementById("propertyFilter").addEventListener("change", e => {
  loadRequests(e.target.value);
});

loadRequests();
await fetch("https://api.veloria.sa/send-notification", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    to: guestEmail,
    subject: "تحديث حالة طلب التعديل",
    html: `
      <p>طلبك لتعديل الحجز رقم ${bookingId} تم <strong>${status}</strong>.</p>
      <p>الفترة الجديدة: ${new_start_date} إلى ${new_end_date}</p>
    `
  })
});
import { getFirestore, collection, query, where, getDocs } from "firebase/firestore";
const db = getFirestore();
const userEmail = "sultan@veloria.sa";

const q = query(collection(db, "edit_requests"), where("email", "==", userEmail));
const snapshot = await getDocs(q);
const container = document.getElementById("myEditRequests");

snapshot.forEach(doc => {
  const r = doc.data();
  container.innerHTML += `
    <div class="request">
      <p>رقم الحجز: ${r.booking_id}</p>
      <p>الفترة الجديدة: ${r.new_start_date} إلى ${r.new_end_date}</p>
      <p>الحالة: <strong>${r.status}</strong></p>
      ${r.status === "بانتظار موافقة المضيف" ? `<button onclick="cancelRequest('${doc.id}')">❌ إلغاء الطلب</button>` : ""}
    </div>
  `;
});
<h2>لوحة المشرف – مراجعة طلبات التعديل</h2>
<select id="statusFilter">
  <option value="all">كل الحالات</option>
  <option value="بانتظار">بانتظار</option>
  <option value="مقبول">مقبول</option>
  <option value="مرفوض">مرفوض</option>
</select>
<div id="editRequests"></div>
function showNotification(message) {
  const box = document.createElement("div");
  box.className = "notification";
  box.textContent = message;
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 5000);
}
await fetch("https://api.veloria.sa/send-notification", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    to: "admin@veloria.sa",
    subject: "طلب تعديل جديد",
    html: `<p>طلب تعديل جديد للحجز رقم ${bookingId}</p>`
  })
});
إشعارات مخصصة حسب نوع الإجراء (تعديل، إلغاء، مراجعة)؟

أو واجهة مركزية للمشرف تشمل الحجوزات، التعديلات، الرسائل؟

أو نظام صلاحيات للمشرفين المتعددين؟
await fetch("https://api.veloria.sa/send-notification", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    to: recipientEmail,
    subject: `إشعار ${actionType} - فيلوريا`,
    html: `<p>تم ${actionType} الحجز رقم ${bookingId}</p><p>${details}</p>`
  })
});
function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.style.display = "none");
  document.getElementById(id + "Section").style.display = "block";
}
function canAccess(section, action) {
  const user = JSON.parse(localStorage.getItem("adminUser"));
  const permission = user.permissions[section];
  return permission === "read_write" || (permission === "read_only" && action === "read");
}
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";

const auth = getAuth();
const db = getFirestore();

document.getElementById("adminLoginForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(this).entries());

  try {
    const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
    const uid = userCredential.user.uid;
    const ref = doc(db, "admins", uid);
    const snapshot = await getDoc(ref);
    const adminData = snapshot.data();

    localStorage.setItem("adminUser", JSON.stringify(adminData));
    window.location.href = "admin-dashboard.html";
  } catch (error) {
    alert("فشل تسجيل الدخول");
  }
});
const admin = JSON.parse(localStorage.getItem("adminUser"));

function canAccess(section, action) {
  const permission = admin.permissions[section];
  return permission === "read_write" || (permission === "read_only" && action === "read");
}

if (canAccess("bookings", "read")) {
  document.getElementById("bookingsSection").style.display = "block";
}
import { collection, addDoc } from "firebase/firestore";

await addDoc(collection(db, "admin_logs"), {
  admin_id: admin.uid,
  timestamp: new Date().toISOString(),
  action: "تعديل حجز",
  booking_id: "abc123",
  details: "تغيير تاريخ الوصول من 1 ديسمبر إلى 10 ديسمبر"
});
const snapshot = await getDocs(collection(db, "admin_logs"));
snapshot.forEach(doc => {
  const log = doc.data();
  document.getElementById("auditLog").innerHTML += `
    <li>${log.admin_id} – ${log.action} – ${log.details} – ${new Date(log.timestamp).toLocaleString("ar-SA")}</li>
  `;
});
function isPermissionActive(admin) {
  const now = new Date();
  const expiry = new Date(admin.expires_at);
  return now <= expiry;
}
function isPermissionActive(admin) {
  const now = new Date();
  const expiry = new Date(admin.expires_at);
  return now <= expiry;
}
document.getElementById("addAdminForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(this).entries());
  data.permissions = {
    bookings: data.role === "مشرف حجوزات" ? "read_write" : "read_only",
    edits: data.role === "مشرف تعديلات" ? "read_write" : "read_only"
  };
  await addDoc(collection(db, "admins"), data);
  alert("تم إضافة المشرف بنجاح");
});
صلاحيات حسب العقار (مشرف على عقارات محددة فقط)؟

أو نظام تسجيل دخول متعدد اللغات؟

أو واجهة إحصائية لمراقبة أداء كل مشرف؟
function canAccessProperty(admin, propertyId) {
  return admin.properties.includes(propertyId);
}
const translations
  <button type="submit" id="loginButton">دخول</button>
</form>
const translations = {
  ar: {
    email: "البريد الإلكتروني:",
    password: "كلمة المرور:",
    login: "دخول"
  },
  en: {
    email: "Email:",
    password: "Password:",
    login: "Login"
  }
};

document.getElementById(" = {
  ar: {
    email: "البريد الإلكتروني:",
    password: "كلمة المرور:",
    login: "دخول"
  },
  en: {
    email: "Email:",
    password: "Password:",
    login: "Login"
  }
};

document.getElementById("languageSelector").addEventListener("change", function() {
  const lang = this.value;
  document.getElementById("emailLabellanguageSelector").addEventListener("change", function() {
  const lang = this.value;
  document.getElementById("emailLabel").textContent = translations[lang].email;
  document.getElementById("passwordLabel").textContent = translations[lang].password;
  document.getElementById("loginButton").textContent = translations[lang].login;
});
  <tbody id="statsTable"></tbody>
</table>
const logs = await getDocs(collection(db, "admin_logs"));
const stats = {};

logs.forEach(doc => {
  const log = doc.data();
  const id = log.admin_id;
  if (!stats[id]) stats[id] = { تعديل: 0, إلغاء: 0, مراجعة: 0 };
  if (log.action.includes("تعديل")) stats[id].تعديل++;
  if (log.action.includes("إلغاء")) stats[id].إلغاء++;
  if (log.action.includes("مراجعة")) stats[id].مراجعة++;
});

const table = document.getElementById("performanceTable");
Object.entries(stats).forEach(([admin, s]) => {
  const total = s.تعديل + s.إلغاء + s.مراجعة;
  table.innerHTML += `<tr><td>${admin}</td><td>${s.تعديل}</td><td>${s.إلغاء}</td><td>${s.مراجعة}</td><td>${total}</td></tr>`;
});
function checkInactivity(adminId, logs) {
  const recent = logs.filter(log => log.admin_id === adminId && new Date(log.timestamp) > Date.now() - 7 * 24 * 60 * 60 * 1000);
  if (recent.length === 0) {
    showNotification("⚠️ انخفاض نشاط المشرف " + adminId);
    sendEmailAlert(adminId);
  }
}
function sendEmailAlert(adminId) {
  fetch("https://api.veloria.sa/send-notification", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      to: `${adminId}@veloria.sa`,
      subject: "تنبيه انخفاض النشاط",
      html: `<p>لم يتم تسجيل أي نشاط لك خلال الأسبوع الماضي. يرجى مراجعة لوحة التحكم.</p>`
    })
  });
}
function exportToPDF() {
  const doc = new jsPDF();
  doc.text("مقارنة أداء المشرفين", 10, 10);
  doc.autoTable({ html: '#performanceTable' });
  doc.save("admin-performance.pdf");
}
function exportToPDF() {
  const doc = new jsPDF();
  doc.text("مقارنة أداء المشرفين", 10, 10);
  doc.autoTable({ html: '#performanceTable' });
  doc.save("admin-performance.pdf");
}
// عرض السجل الزمني لكل إجراء
logs.forEach(log => {
  auditLog.innerHTML += `<li>${log.admin_id} – ${log.action} – ${log.details} – ${new Date(log.timestamp).toLocaleString("ar-SA")}</li>`;
});
if (!canAccess(section, action)) {
  showNotification("🚫 ليس لديك صلاحية لتنفيذ هذا الإجراء");
  logAdminAttempt(section, action);
}
admins.forEach(admin => {
  const m = admin.metrics;
  const score = m.edits_handled * 2 + m.reviews * 1.5 + m.cancellations * 1 - m.violations * 5 - m.avg_response_time * 2;
  const grade = score >= 85 ? "A" : score >= 70 ? "B" : score >= 50 ? "C" : "D";

  document.getElementById("ratingTable").innerHTML += `
    <tr>
      <td>${admin.admin_id}</td>
      <td>${m.edits_handled + m.reviews + m.cancellations}</td>
      <td>${m.violations}</td>
      <td>${m.avg_response_time}</td>
      <td>${Math.round(score)}</td>
      <td>${grade}</td>
    </tr>
  `;
});
if (grade === "D") {
  showNotification("⚠️ تقييمك منخفض، يرجى تحسين الأداء");
  sendEmailAlert(admin.admin_id, grade);
}
admins.forEach(admin => {
  const m = admin.metrics;
  const score = m.edits_handled * 2 + m.reviews * 1.5 + m.cancellations * 1 - m.violations * 5 - m.avg_response_time * 2;
  const grade = score >= 85 ? "A" : score >= 70 ? "B" : score >= 50 ? "C" : "D";

  document.getElementById("reportTableBody").innerHTML += `
    <tr>
      <td>${admin.name}</td>
      <td>${m.edits_handled}</td>
      <td>${m.cancellations}</td>
      <td>${m.reviews}</td>
      <td>${m.avg_response_time}</td>
      <td>${m.violations}</td>
      <td>${Math.round(score)}</td>
      <td>${grade}</td>
    </tr>
  `;
});
function exportMonthlyReport() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(16);
  doc.text("تقرير تقييم المشرفين – نوفمبر 2025", 15, 20);

  doc.autoTable({
    html: "#monthlyReport table",
    startY: 30,
    styles: { font: "Helvetica", fontSize: 10, halign: "center" },
    headStyles: { fillColor: [0, 207, 193] }
  });

  doc.save("تقرير_المشرفين_نوفمبر_2025.pdf");
}
const doc = new jsPDF();
doc.text("تقرير تقييم المشرفين – نوفمبر 2025", 15, 20);
doc.autoTable({ html: "#monthlyReport table", startY: 30 });
const pdfBlob = doc.output("blob");
await fetch("https://api.veloria.sa/send-report", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    to: "admin@veloria.sa",
    subject: "📄 تقرير تقييم المشرفين – نوفمبر 2025",
    message: "يرجى مراجعة التقرير المرفق لأداء المشرفين خلال الشهر.",
    attachment: pdfBlob // يتم تحويله إلى base64 داخل الخادم
  })
});
const nodemailer = require("nodemailer");
const fs = require("fs");

const transporter = nodemailer.createTransport({ /* إعداد SMTP */ });

const mailOptions = {
  from: "noreply@veloria.sa",
  to: "admin@veloria.sa",
  subject: "📄 تقرير تقييم المشرفين – نوفمبر 2025",
  text: "يرجى مراجعة التقرير المرفق.",
  attachments: [{
    filename: "تقرير_المشرفين.pdf",
    path: "./report.pdf"
  }]
};

transporter.sendMail(mailOptions);
const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();

exports.sendReport = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError("unauthenticated", "يجب تسجيل الدخول");
  }

  const uid = context.auth.uid;
  const userDoc = await admin.firestore().collection("admins").doc(uid).get();
  const userData = userDoc.data();

  if (userData.role !== "super_admin") {
    throw new functions.https.HttpsError("permission-denied", "صلاحيات غير كافية");
  }

  // تابع الإرسال...
});
const admin = JSON.parse(localStorage.getItem("adminUser"));
if (admin.role !== "super_admin") {
  document.getElementById("sendReportButton").style.display = "none";
}
import { getStorage, ref, uploadBytes } from "firebase/storage";

const storage = getStorage();
const reportRef = ref(storage, `reports/${year}-${month}.pdf`);
await uploadBytes(reportRef, pdfBlob);
import { getDownloadURL } from "firebase/storage";
import { setDoc, doc } from "firebase/firestore";

const url = await getDownloadURL(reportRef);
await setDoc(doc(db, "monthly_reports", `${year}-${month}`), {
  url,
  created_at: new Date().toISOString(),
  created_by: admin.uid
});
<h2 id="propertyName"></h2>
<div id="imageGallery"></div>
<p id="description"></p>
<ul id="amenitiesList"></ul>
<p><strong>السياسات:</strong> <span id="policies"></span></p>
<p><strong>الموقع:</strong> <span id="location"></span></p>
<button onclick="startBooking()">احجز الآن</button>
const bookingId = "abc123";
const messagesRef = collection(db, "bookings", bookingId, "messages");

const snapshot = await getDocs(messagesRef);
snapshot.forEach(doc => {
  const msg = doc.data();
  chatBox.innerHTML += `<p><strong>${msg.sender}:</strong> ${msg.text}</p>`;
});

chatForm.addEventListener("submit", async e => {
  e.preventDefault();
  const text = new FormData(chatForm).get("message");
  await addDoc(messagesRef, {
    sender: "ضيف",
    text,
    timestamp: new Date().toISOString()
  });
});
const snapshot = await getDocs(collection(db, "monthly_reports"));
snapshot.forEach(doc => {
  const r = doc.data();
  reportList.innerHTML += `
    <li>
      تقرير ${doc.id} – أنشئ بواسطة ${r.created_by} بتاريخ ${new Date(r.created_at).toLocaleDateString("ar-SA")}
      <a href="${r.url}" target="_blank">📄 تحميل التقرير</a>
    </li>
  `;
});
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

const auth = getAuth();
document.getElementById("guestLoginForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(this).entries());

  try {
    const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
    const uid = userCredential.user.uid;
    localStorage.setItem("guestUID", uid);
    window.location.href = "booking.html"; // أو صفحة الحجوزات
  } catch (error) {
    alert("فشل تسجيل الدخول");
  }
});
const hostUID = localStorage.getItem("hostUID");
const propertiesRef = collection(db, "properties");
const q = query(propertiesRef, where("owner_id", "==", hostUID));
const snapshot = await getDocs(q);

snapshot.forEach(doc => {
  const p = doc.data();
  propertyList.innerHTML += `<div><h3>${p.name}</h3><p>${p.description}</p></div>`;
});

function showAddForm() {
  document.getElementById("addForm").style.display = "block";
}

async function addProperty() {
  await addDoc(collection(db, "properties"), {
    name: name.value,
    description: description.value,
    owner_id: hostUID,
    status: "نشط"
  });
  alert("تم إضافة العقار");
}
<h2>إنشاء حساب جديد</h2>
<form id="guestSignupForm">
  <input type="text" name="full_name" placeholder="الاسم الكامل" required />
  <input type="email" name="email" placeholder="البريد الإلكتروني" required />
  <input type="password" name="password" placeholder="كلمة المرور" required />
  <button type="submit">تسجيل</button>
</form>
function canAccessProperty(host, propertyId) {
  return host.properties.includes(propertyId);
}
const bookings = await getDocs(query(collection(db, "bookings"), where("property_id", "==", "001")));
const events = [];

bookings.forEach(doc => {
  const b = doc.data();
  events.push({
    title: "محجوز",
    start: b.start_date,
    end: b.end_date,
    color: "#ff4c4c"
  });
});

const calendar = new FullCalendar.Calendar(document.getElementById("calendar"), {
  initialView: "dayGridMonth",
  locale: "ar",
  events
});
calendar.render();
إمكانية تعديل الحجز من داخل التقويم؟

أو عرض السعر اليومي داخل التقويم؟

أو تقويم تفاعلي للضيوف قبل الحجز؟
إمكانية تعديل الحجز من داخل التقويم؟

أو عرض السعر اليومي داخل التقويم؟

أو تقويم تفاعلي للضيوف قبل الحجز؟
const bookedDates = [...]; // تواريخ محجوزة مسبقًا

const calendar = new FullCalendar.Calendar(document.getElementById("calendar"), {
  initialView: "dayGridMonth",
  selectable: true,
  select: function(info) {
    const start = info.startStr;
    const end = info.endStr;
    if (bookedDates.includes(start) || bookedDates.includes(end)) {
      alert("التاريخ غير متاح");
      return;
    }
    document.getElementById("start_date").value = start;
    document.getElementById("end_date").value = end;
  },
  events: bookedDates.map(date => ({
    start: date,
    display: "background",
    backgroundColor: "#ffcccc"
  }))
});
const prices = await getDocs(query(collection(db, "seasonal_prices"), where("property_id", "==", "001")));
const events = [];

prices.forEach(doc => {
  const p = doc.data();
  const color = p.price >= 1800 ? "#ffcccb" : p.price >= 1200 ? "#fff3cd" : "#d4edda";
  events.push({
    title: `${p.price} ر.س`,
    start: p.date,
    display: "background",
    backgroundColor: color
  });
});

calendar.addEventSource(events);
const bookings = await getDocs(query(collection(db, "bookings"), where("property_id", "==", "001")));
const events = [];

bookings.forEach(doc => {
  const b = doc.data();
  events.push({
    title: "محجوز",
    start: b.start_date,
    end: b.end_date,
    color: "#ff4c4c"
  });
});

const calendar = new FullCalendar.Calendar(document.getElementById("calendar"), {
  initialView: "dayGridMonth",
  locale: "ar",
  events
});
calendar.render();
const bookings = await getDocs(collection(db, "bookings"));
const events = [];

bookings.forEach(doc => {
  const b = doc.data();
  events.push({
    title: `${b.property_id} – ${b.full_name}`,
    start: b.start_date,
    end: b.end_date,
    color: b.status === "مؤكد" ? "#28a745" : b.status === "ملغي" ? "#dc3545" : "#ffc107"
  });
});

const calendar = new FullCalendar.Calendar(document.getElementById("adminCalendar"), {
  initialView: "dayGridMonth",
  locale: "ar",
  events
});
calendar.render();
تقويم تفاعلي يسمح بالحجز المباشر من الضيف؟

أو تقويم شهري قابل للطباعة؟

أو تقويم يظهر إشعارات عند تداخل الحجوزات
async function checkOverlap(start, end, propertyId) {
  const q = query(collection(db, "bookings"), where("property_id", "==", propertyId));
  const snapshot = await getDocs(q);
  const newStart = new Date(start);
  const newEnd = new Date(end);

  for (const doc of snapshot.docs) {
    const b = doc.data();
    const existingStart = new Date(b.start_date);
    const existingEnd = new Date(b.end_date);

    const overlap = newStart <= existingEnd && newEnd >= existingStart;
    if (overlap) {
      alert(`⚠️ يوجد حجز متداخل من ${b.start_date} إلى ${b.end_date}`);
      return true;
    }
  }
  return false;
}
