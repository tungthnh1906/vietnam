
function pageLoaded() {
  console.log("Trang đã tải xong!");
  addTabFocus();
}


function upDate(previewPic) {
  console.log("Sự kiện kích hoạt cho:", previewPic.alt);
  let display = document.getElementById("image");
  display.style.backgroundImage = "url('" + previewPic.src + "')";
  display.innerHTML = previewPic.alt;
}


function unDo() {
  console.log("Hoàn tác hình nền");
  let display = document.getElementById("image");
  display.style.backgroundImage = "url('')";
  display.innerHTML = "Di chuột qua hoặc chọn một hình ảnh bên dưới để hiển thị ở đây.";
}


function addTabFocus() {
  console.log("Đang thêm thuộc tính tabindex cho ảnh...");
  let images = document.querySelectorAll(".preview");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", i + 1);
    console.log("tabindex được thêm cho ảnh:", i + 1);
  }
}
