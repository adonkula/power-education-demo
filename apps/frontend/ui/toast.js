const toast = document.querySelector("#toast");
let toastTime;

export function showToast(t) {
  toast.textContent = t;
  toast.style.display = "block";
  clearTimeout(toastTime);
  toastTime = setTimeout(() => (toast.style.display = "none"), 3800);
}
