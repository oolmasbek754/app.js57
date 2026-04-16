// 1-usul
//  const list = document.querySelector("ol");
//  let num = 100000;
//    while (num > 0) {
//    const list_item = document.createElement("li");
//    list_item.textContent = "hiii";
//    list.appendChild(list_item);
//    num = num - 1;
//  }

//  // 2-usul
// do {
//    const list_item = document.createElement("li");
//     list_item.textContent = "hiii";
//     list.appendChild(list_item);
//     num = num - 1;
// } while (num > 0)


// 3-usul
// const arr = Array.from({ length: 10000 }); 

// for (key of arr) {
//     const list_item = document.createElement("li");
//     list_item.textContent = "hiii";
//     list.appendChild(list_item);
// }

// 4-usul
//const list = document.querySelector("ol");

//for (let i = 0; i < 10000; i++) {
//  const li = document.createElement("li");
//  li.textContent = "hiii";
//  list.appendChild(li);
//}

// 5-usul
//  const list = document.querySelector("ol");

//  Array(10000).fill(0).forEach(() => {
//  const li = document.createElement("li");
//  li.textContent = "hiii";
//  list.appendChild(li);
//});

// 6-usul
// const list = document.querySelector("ol");
// const fragment = document.createDocumentFragment();

// for (let i = 0; i < 10000; i++) {
//  const li = document.createElement("li");
//  li.textContent = "hiii";
//  fragment.appendChild(li);
//}

// list.appendChild(fragment);

// 7-usul
const list = document.querySelector("ol");

  let html = "";
  for (let i = 0; i < 10000; i++) {
  html += "<li>hiii</li>";
}

 list.innerHTML = html;
