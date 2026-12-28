const users = window.localStorage.getItem("users");
const newData = JSON.parse(users) || [];
const tbody = document.querySelector("#table-body");

newData.forEach((item, index) => {
  // console.log(item);

  const tr = document.createElement("tr");

  const tdNumber = document.createElement("td");
  tdNumber.textContent = index + 1;

  const tdName = document.createElement("td");
  tdName.textContent = item.nama;

  const tdAge = document.createElement("td");
  tdAge.textContent = item.umur;

  const tdGender = document.createElement("td");
  tdGender.textContent = item.jenis_kelamin;

  const tdPerokok = document.createElement("td");
  tdPerokok.textContent = item.pilihan;

  const tdVariant = document.createElement("td");
  tdVariant.textContent = item.variant;

  tr.append(tdNumber, tdName, tdAge, tdGender, tdPerokok, tdVariant);

  tbody.appendChild(tr);
});
