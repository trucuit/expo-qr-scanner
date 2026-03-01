/**
 * Script để generate Feature Graphic từ HTML sang PNG
 *
 * Cách sử dụng:
 * 1. Cài đặt dependencies:
 *    npm install puppeteer
 *
 * 2. Chạy script:
 *    node scripts/generate-feature-graphic.js
 *
 * Output: assets/feature-graphic-1024x500.png
 */

const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function generateFeatureGraphic() {
  console.log('🚀 Bắt đầu generate Feature Graphic...');

  const browser = await puppeteer.launch({
    headless: 'new'
  });

  try {
    const page = await browser.newPage();

    // Set viewport để đảm bảo render đúng kích thước
    await page.setViewport({
      width: 1024,
      height: 500,
      deviceScaleFactor: 2 // 2x resolution cho chất lượng cao hơn
    });

    // Đọc HTML file
    const htmlPath = path.join(__dirname, '../assets/feature-graphic.html');
    const htmlContent = fs.readFileSync(htmlPath, 'utf8');

    // Load HTML
    await page.setContent(htmlContent, {
      waitUntil: 'networkidle0'
    });

    // Tìm element feature-graphic
    const element = await page.$('.feature-graphic');

    if (!element) {
      throw new Error('Không tìm thấy element .feature-graphic');
    }

    // Screenshot element
    const outputPath = path.join(__dirname, '../assets/feature-graphic-1024x500.png');
    await element.screenshot({
      path: outputPath,
      type: 'png'
    });

    console.log('✅ Feature Graphic đã được tạo thành công!');
    console.log(`📁 File location: ${outputPath}`);
    console.log(`📏 Kích thước: 1024 x 500 px`);

  } catch (error) {
    console.error('❌ Lỗi khi generate:', error.message);
    throw error;
  } finally {
    await browser.close();
  }
}

// Chạy script
if (require.main === module) {
  generateFeatureGraphic()
    .then(() => {
      console.log('\n🎉 Hoàn thành!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n💥 Script failed:', error);
      process.exit(1);
    });
}

module.exports = { generateFeatureGraphic };
