const users = window.localStorage.getItem("users");
const newData = JSON.parse(users);

newData.forEach((item, index) => {
  // console.log(item);

  const tbody = $("#table-body");
  const tr = $("<tr></tr>");
  tr.addClass("odd:bg-white even:bg-sky-400");

  const number = $("<td></td>");
  $(number).text(index + 1);
  $(number).addClass("border border-gray-300 text-center p-2");

  const name = $("<td></td>");
  $(name).text(`${item.nama}`);
  $(name).addClass("border border-gray-300 text-center p-2");

  const age = $("<td></td>");
  $(age).text(`${item.umur}`);
  $(age).addClass("border border-gray-300 text-center p-2 ");

  const gender = $("<td></td>");
  $(gender).text(`${item.jenis_kelamin}`);
  $(gender).addClass("border border-gray-300 text-center p-3");

  const choose = $("<td></td>");
  $(choose).text(item.pilihan);
  $(choose).addClass("border border-gray-300 text-center p-2");

  const variant1 = $("<td></td>");
  const variant2 = $("<td></td>");
  const variant3 = $("<td></td>");
  const variant4 = $("<td></td>");

  $(variant1).text("-").addClass("border border-gray-300 text-center p-2");
  $(variant2).text("-").addClass("border border-gray-300 text-center p-2");
  $(variant3).text("-").addClass("border border-gray-300 text-center p-2");
  $(variant4).text("-").addClass("border border-gray-300 text-center p-2");

  for (let i = 0; i < item.variant.length; i++) {
    const cigars = item.variant[i];

    if (cigars === "Gudang Garam Filter") {
      $(variant1).text(cigars);
    } else if (cigars === "Lucky Strike") {
      $(variant2).text(cigars);
    } else if (cigars === "Marlboro") {
      $(variant3).text(cigars);
    } else if (cigars === "Esse") {
      $(variant4).text(cigars);
    }
  }

  tr.append(
    number,
    name,
    age,
    gender,
    choose,
    variant1,
    variant2,
    variant3,
    variant4,
  );

  tbody.append(tr);
});
