function login() {
  const u = document.getElementById("username").value;
  const p = document.getElementById("password").value;

  if (u === "hc13650" && p === "Chula0513650") {
    document.getElementById("msg").innerText = "Login สำเร็จ";
  } else {
    document.getElementById("msg").innerText = "Username หรือ Password ไม่ถูกต้อง";
  }
}
