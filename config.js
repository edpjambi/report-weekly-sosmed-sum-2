// Master Data 11 Toko Sumatera 2
const STORES_SUMATERA_2 = [
  { loc: "300", name: "MDS LUBUK LINGGAU" },
  { loc: "312", name: "MDS LIPPO PLAZA JAMBI" },
  { loc: "334", name: "MDS OPI PALEMBANG" },
  { loc: "337", name: "MDS BASKO GRAND MALL PADANG" },
  { loc: "338", name: "MDS PSX MALL" },
  { loc: "345", name: "MDS CENTRAL PLAZA LAMPUNG" },
  { loc: "350", name: "MDS BENGKULU INDAH MALL" },
  { loc: "382", name: "MDS BATURAJA" },
  { loc: "384", name: "MDS LAHAT" },
  { loc: "443", name: "MDS CITIMALL PRABUMULIH" },
  { loc: "445", name: "MDS PTC PALEMBANG" }
];

// Ganti dengan konfigurasi dari Firebase Console Anda
const firebaseConfig = {
apiKey: "AIzaSyBOEivfVdWJwLOrVUaFz-EKb6wLANp3R6Q",
  authDomain: "report-weekly-sosmed-sum-2.firebaseapp.com",
  projectId: "report-weekly-sosmed-sum-2",
  storageBucket: "report-weekly-sosmed-sum-2.firebasestorage.app",
  messagingSenderId: "60455307380",
  appId: "1:60455307380:web:8fd8015978ed0de65a2921",
  measurementId: "G-8PF4STZ2KW"
};

if (typeof firebase !== 'undefined' && !firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const auth = typeof firebase !== 'undefined' ? firebase.auth() : null;
const db = typeof firebase !== 'undefined' ? firebase.firestore() : null;

function getSessionUser() {
  const raw = sessionStorage.getItem("mds_sosmed_user");
  if (!raw) {
    window.location.href = "index.html";
    return null;
  }
  return JSON.parse(raw);
}

function logoutUser() {
  if (auth) {
    auth.signOut().finally(() => {
      sessionStorage.removeItem("mds_sosmed_user");
      window.location.href = "index.html";
    });
  } else {
    sessionStorage.removeItem("mds_sosmed_user");
    window.location.href = "index.html";
  }
}
