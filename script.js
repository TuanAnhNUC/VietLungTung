// const title = document.querySelector("h1");
const description = document.querySelector("#description");
const button = document.querySelector("#start-writing");
button.addEventListener("click", function() {
    description.textContent = "Hãy bắt đầu tìm hiểu và tạo nên câu truyện đầu tiên";
});

const image = document.querySelector("img");
image.src = "images/test2.jpg";

const readMoreButton = document.querySelector("#read-more");
const storyDescription = document.querySelector("#story-description");
let expanded = false;
readMoreButton.addEventListener("click", function() {
    if (!expanded) {
        storyDescription.textContent = "Một chiếc lá nhỏ bắt đầu cuộc hành trình của mình... Nó bay qua những ngọn núi, dòng sông và cuối cùng tìm được nơi mình thuộc về.";
        readMoreButton.textContent = "Thu gọn";
        expanded = true;
    } else {
        storyDescription.textContent = "Một chiếc lá nhỏ bắt đầu cuộc hành trình của mình...";
        readMoreButton.textContent = "Đọc thêm";
        expanded = false;
    }
})

const resultButton = document.querySelector("#result");
const storyNameInput = document.querySelector("#story-name");
const authorInput = document.querySelector("#author");
const resultContainer = document.querySelector("#result-container");

resultButton.addEventListener("click", function() {
    if (storyNameInput.value.trim() === "" || authorInput.value.trim() === "") {
        alert("Vui lòng điền đầy đủ tên truyện và tác giả trước khi xác nhận.");
    } else {
        console.log("Tên truyện: " + storyNameInput.value.trim());
        console.log("Tác giả: " + authorInput.value.trim());
        resultContainer.textContent = "Thành công! \n" + "Tên truyện: " + storyNameInput.value.trim() + "\n" + "Tác giả: " + authorInput.value.trim();
    }
});