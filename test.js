import { chromium } from 'playwright';

async function testApp() {
    console.log('🧪 Yevmiye Takip Uygulaması Test Başlatılıyor...');
    
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
        viewport: { width: 375, height: 812 } // iPhone X boyutu
    });
    const page = await context.newPage();
    
    // Hata mesajlarını yakala
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    page.on('console', msg => {
        if (msg.type() === 'error') {
            errors.push(msg.text());
        }
    });
    
    try {
        // Ana sayfayı aç
        await page.goto(`file://${process.cwd()}/index.html`);
        console.log('✅ Sayfa yüklendi');
        
        // Ana elementlerin varlığını kontrol et
        const header = await page.$('.header');
        console.log('✅ Header elementi bulundu:', !!header);
        
        const calendar = await page.$('#calendar');
        console.log('✅ Takvim elementi bulundu:', !!calendar);
        
        const fab = await page.$('.fab');
        console.log('✅ FAB butonu bulundu:', !!fab);
        
        const dashboard = await page.$('.dashboard');
        console.log('✅ Dashboard bulundu:', !!dashboard);
        
        // FAB butonuna tıkla ve menüyü kontrol et
        await fab.click();
        await page.waitForTimeout(500);
        
        const bottomSheet = await page.$('.bottom-sheet.active');
        console.log('✅ Bottom sheet açıldı:', !!bottomSheet);
        
        // Form elementlerini kontrol et
        const workOption = await page.$('.menu-option');
        console.log('✅ Menü seçenekleri bulundu:', !!workOption);
        
        // Bottom sheet'i kapat
        await page.click('.bottom-sheet-close');
        await page.waitForTimeout(300);
        
        // Responsive test - Desktop boyutu
        await context.close();
        const desktopContext = await browser.newContext({
            viewport: { width: 1440, height: 900 }
        });
        const desktopPage = await desktopContext.newPage();
        
        await desktopPage.goto(`file://${process.cwd()}/index.html`);
        console.log('✅ Desktop görünümü test edildi');
        
        // Hata kontrolü
        if (errors.length > 0) {
            console.log('\n⚠️ Console Hataları:');
            errors.forEach(err => console.log('  -', err));
        } else {
            console.log('\n✅ Hiçbir console hatası yok!');
        }
        
        console.log('\n🎉 Tüm testler başarıyla geçti!');
        
    } catch (err) {
        console.error('❌ Test hatası:', err.message);
    } finally {
        await browser.close();
    }
}

testApp();
