// Master Data 11 Toko Regional Sumatera 2
const STORES_SUMATERA_2 = [
  { loc: "300", name: "MDS LUBUK LINGGAU", ig: "@matahari_lubuk_linggau", tiktok: "@matahari_lubuklinggau", wa: "WA Business 300" },
  { loc: "312", name: "MDS LIPPO PLAZA JAMBI", ig: "@matahari_lippo_plaza_jambi", tiktok: "@matahari_lippoplazajambi", wa: "WA Business 312" },
  { loc: "334", name: "MDS OPI PALEMBANG", ig: "@matahari_opi_palembang", tiktok: "@matahari_opipalembang", wa: "WA Business 334" },
  { loc: "337", name: "MDS BASKO GRAND MALL PADANG", ig: "@matahari_basko_padang", tiktok: "@matahari_baskopadang", wa: "WA Business 337" },
  { loc: "338", name: "MDS PSX MALL", ig: "@matahari_psx_palembang", tiktok: "@matahari_psxmall", wa: "WA Business 338" },
  { loc: "345", name: "MDS CENTRAL PLAZA LAMPUNG", ig: "@matahari_centralplaza_lampung", tiktok: "@matahari_cplampung", wa: "WA Business 345" },
  { loc: "350", name: "MDS BENGKULU INDAH MALL", ig: "@matahari_bengkulu_indah_mall", tiktok: "@matahari_bimbengkulu", wa: "WA Business 350" },
  { loc: "382", name: "MDS BATURAJA", ig: "@matahari_baturaja", tiktok: "@matahari_baturaja", wa: "WA Business 382" },
  { loc: "384", name: "MDS LAHAT", ig: "@matahari_lahat", tiktok: "@matahari_lahat", wa: "WA Business 384" },
  { loc: "443", name: "MDS CITIMALL PRABUMULIH", ig: "@matahari_citimall_prabumulih", tiktok: "@matahari_prabumulih", wa: "WA Business 443" },
  { loc: "445", name: "MDS PTC PALEMBANG", ig: "@matahari_ptc_palembang", tiktok: "@matahari_ptcpalembang", wa: "WA Business 445" }
];

// Konfigurasi Firebase Project: report-weekly-sosmed-sum-2
const firebaseConfig = {
  apiKey: "AIzaSyBOEivfVdWJwLOrVUaFz-EKb6wLANp3R6Q",
  authDomain: "report-weekly-sosmed-sum-2.firebaseapp.com",
  projectId: "report-weekly-sosmed-sum-2",
  storageBucket: "report-weekly-sosmed-sum-2.firebasestorage.app",
  messagingSenderId: "60455307380",
  appId: "1:60455307380:web:8fd8015978ed0de65a2921",
  measurementId: "G-8PF4STZ2KW"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

function getDefaultHandle(loc, platform) {
  const s = STORES_SUMATERA_2.find(item => item.loc === loc);
  if (!s) return "";
  if (platform === "IG") return s.ig;
  if (platform === "TIKTOK") return s.tiktok;
  return s.wa;
}

function getSessionUser() {
  let raw = null;
  try { raw = sessionStorage.getItem("mds_sosmed_user") || localStorage.getItem("mds_session"); } catch (e) {}
  if (!raw) { window.location.replace("index.html"); return null; }
  try { return JSON.parse(raw); } catch (e) { window.location.replace("index.html"); return null; }
}

// Verifikasi ulang sesi ke Firebase Auth + Firestore (localStorage mudah dimanipulasi).
// Jika login Firebase sudah habis atau role di database berbeda, sesi diperbarui / dipaksa login ulang.
function verifySession(session) {
  auth.onAuthStateChanged(async (fbUser) => {
    if (!fbUser) { clearSession(); window.location.replace("index.html"); return; }
    try {
      const snap = await db.collection("users").where("email", "==", fbUser.email.toLowerCase()).limit(1).get();
      if (snap.empty) return;
      const u = snap.docs[0].data();
      if (u.role !== session.role || u.loc !== session.loc) {
        const fresh = { ...session, role: u.role, loc: u.loc, storeName: u.storeName };
        sessionStorage.setItem("mds_sosmed_user", JSON.stringify(fresh));
        localStorage.setItem("mds_session", JSON.stringify(fresh));
        window.location.replace(u.role === "admin" ? "dashboard.html" : "input.html");
      }
    } catch (e) { console.warn("verifySession:", e.message); }
  });
}

function clearSession() {
  try { localStorage.removeItem("mds_session"); sessionStorage.removeItem("mds_sosmed_user"); } catch (e) {}
}

// Escape teks dari database sebelum dimasukkan ke innerHTML (cegah XSS)
function esc(v) {
  return String(v == null ? "" : v).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

// Pesan error login yang ramah
function friendlyAuthError(err) {
  const m = {
    "auth/invalid-credential": "Email atau password salah.",
    "auth/wrong-password": "Email atau password salah.",
    "auth/user-not-found": "Akun tidak ditemukan. Hubungi SPV Area.",
    "auth/invalid-email": "Format email tidak valid.",
    "auth/too-many-requests": "Terlalu banyak percobaan. Coba lagi beberapa menit lagi.",
    "auth/network-request-failed": "Koneksi internet bermasalah. Periksa jaringan Anda.",
    "auth/user-disabled": "Akun dinonaktifkan. Hubungi SPV Area."
  };
  return m[err.code] || "Login gagal. Silakan coba lagi.";
}

function logoutUser() {
  auth.signOut().finally(() => {
    clearSession();
    window.location.href = "index.html";
  });
}
