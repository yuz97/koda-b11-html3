const content = document.createElement("div");
const users = window.localStorage.getItem("users");

const newData = JSON.parse(users);
newData.forEach((item) => {
  const nama = (document.createElement("p").textContent = item.nama + " ");
  const umur = (document.createElement("p").textContent = item.umur + " ");
  const jenis_kelamin = (document.createElement("p").textContent =
    item.jenis_kelamin + " ");
  const pilihan = (document.createElement("p").textContent =
    item.pilihan + " ");

  const variant = (document.createElement("p").textContent =
    item.variant + " ");

  const div = document.createElement("div");
  div.append(nama, umur, jenis_kelamin, pilihan, variant);
  content.append(div);
});
document.body.prepend(content);
