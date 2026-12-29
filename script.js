const form = $("#form");
const getUser = JSON.parse(window.localStorage.getItem("users")) || [];

form.on("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData.entries());
  const variant = formData.getAll("variant");

  getUser.push({ ...data, variant });

  window.localStorage.setItem("users", JSON.stringify(getUser));

  e.target.reset();
  window.location.href = "./table.html";
});
