const users = window.localStorage.getItem("users");
const newData = JSON.parse(users);

newData.forEach((item, index) => {
  const tbody = $("#table-body");
  const tr = $("<tr></tr>");
  tr.addClass("odd:bg-white even:bg-sky-400");

  const number = $("<td></td>");
  $(number[0]).text(index + 1);
  $(number[0]).addClass("border border-gray-300 text-center p-2");

  const name = $("<td></td>");
  $(name[0]).text(`${item.nama}`);
  $(name[0]).addClass("border border-gray-300 text-center p-2");

  const age = $("<td></td>");
  $(age[0]).text(`${item.umur}`);
  $(age[0]).addClass("border border-gray-300 text-center p-2 ");

  const gender = $("<td></td>");
  $(gender[0]).text(`${item.jenis_kelamin}`);
  $(gender[0]).addClass("border border-gray-300 text-center p-3");

  const choose = $("<td></td>");
  $(choose[0]).text(`${item.pilihan}`);
  $(choose[0]).addClass("border border-gray-300 text-center p-2");

  const variant = $("<td></td>");
  $(variant[0]).text(`${item.variant}`);
  $(variant[0]).addClass("border border-gray-300 text-center p-2");

  tr.append(number, name, age, gender, choose, variant);
  tbody.append(tr);
});
