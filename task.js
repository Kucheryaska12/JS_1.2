let click_cnt = document.getElementById('clicker__counter');
let cookie = document.getElementById('cookie');
let speed = document.getElementById('clicker__speed');
let startTime = Date.now();
let endTime = 0;


cookie.onclick =  () => {
    endTime = Date.now();
    click_cnt.textContent = Number(click_cnt.textContent) + 1; 
    if (click_cnt.textContent % 2 === 1) {
      cookie.width += 20; cookie.height += 20
    } else {
      cookie.width -= 20; cookie.height -= 20
    }
    speed.textContent = Math.round(100000 / (endTime - startTime)) / 100;
    startTime = endTime
}
