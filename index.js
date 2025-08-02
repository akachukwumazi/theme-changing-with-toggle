const toggle = document.getElementById("label_toggler")
const content = document.getElementById("content");
const input = document.getElementById("toggle");


if (localStorage.getItem("theme") === "dark") {
  input.checked = true;
  document.documentElement.classList.add("dark");
}else {
  input.checked = false;
  document.documentElement.classList.remove("dark");
}




toggle.addEventListener("click", (e) => {
  e.preventDefault();

  input.checked = !input.checked;
  const html = document.documentElement;

  if (input.checked) {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
  }else{
    html.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
//   input.checked = input.checked;
});