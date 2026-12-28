const form = document.getElementById("form");
const fetchUser = JSON.parse(window.localStorage.getItem("users")) || [];

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const formdata = new FormData(e.target);
  const data = Object.fromEntries(formdata.entries());
  fetchUser.push(data);
  // console.log(fetchUser.push(data));

  window.localStorage.setItem("users", JSON.stringify(fetchUser));

  e.target.reset();
  window.location.href = "./submission.html";
});
