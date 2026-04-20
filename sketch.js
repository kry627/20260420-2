let capture;
let pg;

function setup() {
  createCanvas(windowWidth, windowHeight);
  capture = createCapture(VIDEO);
  // 隱藏預設產生的 HTML DOM 元件，我們只在畫布上繪製
  capture.hide();
}

function draw() {
  background('#e7c6ff');

  // 計算影像寬高為視窗的 60%
  let w = width * 0.6;
  let h = height * 0.6;
  // 計算置中座標
  let x = (width - w) / 2;
  let y = (height - h) / 2;

  image(capture, x, y, w, h);

  // 當攝影機準備好且寬高大於 0 時，建立或更新圖層
  if (capture.width > 0) {
    if (!pg) {
      pg = createGraphics(capture.width, capture.height);
    }

    pg.clear(); // 清除上一幀的內容，保持透明
    capture.loadPixels();
    
    pg.textAlign(CENTER, CENTER);
    pg.textSize(8);
    pg.fill(0); // 設定文字顏色（黑色，可依需求調整）

    // 以 20x20 為單位進行取樣
    for (let i = 0; i < capture.width; i += 20) {
      for (let j = 0; j < capture.height; j += 20) {
        let index = (i + j * capture.width) * 4;
        let r = capture.pixels[index];
        let g = capture.pixels[index + 1];
        let b = capture.pixels[index + 2];
        let avg = floor((r + g + b) / 3);

        // 在該單位位置顯示計算出來的平均值
        pg.text(avg, i + 10, j + 10);
      }
    }
    // 將處理好的圖層繪製在視訊畫面上方，使用與視訊相同的座標與縮放比例
    image(pg, x, y, w, h);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
