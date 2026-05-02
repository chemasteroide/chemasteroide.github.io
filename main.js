const testBtn = document.getElementById("test-btn")
const countLbl = document.getElementById("count-lbl")
count = 0

testBtn.addEventListener('click', function(event) {
    console.log("testBtn clicked")
    countLbl.textContent = ++count
})