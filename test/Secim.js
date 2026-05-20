const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Secim", function () {
  let Secim;
  let secim;
  let sahip;
  let secmen1;
  let secmen2;
  let secmen3;
  let secmen4;
  let secmen5;
  let yetkisizKullanici;

  beforeEach(async function () {
    // Hesapları al
    [sahip, secmen1, secmen2, secmen3, secmen4, secmen5, yetkisizKullanici] = await ethers.getSigners();

    // Sözleşmeyi deploy et
    Secim = await ethers.getContractFactory("Secim");
    secim = await Secim.deploy([
      secmen1.address,
      secmen2.address,
      secmen3.address,
      secmen4.address,
      secmen5.address
    ]);
    await secim.deployed();
  });

  // Test 1: Sözleşme başarılı bir şekilde ağa yüklenebiliyor mu?
  it("Sozlesme basarili bir sekilde aga yuklenebiliyor mu?", async function () {
    expect(await secim.sahip()).to.equal(sahip.address);
    expect(await secim.secimDevamEdiyor()).to.equal(true);
  });

  // Test 2: Bir seçmen başarılı bir şekilde oyunu kullanabiliyor mu?
  it("Bir secmen basarili bir sekilde oyunu kullanabiliyor mu?", async function () {
    await secim.connect(secmen1).oyVer(1);
    const [aday1Oy, aday2Oy] = await secim.oyDurumu();
    expect(aday1Oy).to.equal(1);
    expect(aday2Oy).to.equal(0);
  });

  // Test 3: Seçmen olmayan bir hesaptan gelen bir işlemin talebi başarısızlıkla sonuçlanıyor mu?
  it("Secmen olmayan bir hesaptan gelen bir islemin talebi basarisizlikla sonuclaniyor mu?", async function () {
    await expect(secim.connect(yetkisizKullanici).oyVer(1)).to.be.revertedWith("Yetkili secmen degilsiniz");
  });

  // Test 4: Daha önce oy kullanmış bir seçmenin tekrar oy kullanma girişimi başarısızlıkla sonuçlanıyor mu?
  it("Daha once oy kullanmis bir secmenin tekrar oy kullanma girisimi basarisizlikla sonuclaniyor mu?", async function () {
    await secim.connect(secmen1).oyVer(1);
    await expect(secim.connect(secmen1).oyVer(1)).to.be.revertedWith("Zaten oy kullandiniz");
  });

  // Test 5: Oy verme işlemi başarılı bir şekilde sonuçlandığında ilgili adayın sayacı bir artıyor mu?
  it("Oy verme islemi basarili bir sekilde sonuclandiginda ilgili adayin sayaci bir artiyor mu?", async function () {
    await secim.connect(secmen1).oyVer(1);
    const [aday1Oy, aday2Oy] = await secim.oyDurumu();
    expect(aday1Oy).to.equal(1);
    expect(aday2Oy).to.equal(0);
  });

  // Test 6: İki seçmen belli bir aday için oy kullandığında ilgili adayın sayaç değeri iki artıyor mu?
  it("Iki secmen belli bir aday icin oy kullandiginda ilgili adayin sayac degeri iki artiyor mu?", async function () {
    await secim.connect(secmen1).oyVer(1);
    await secim.connect(secmen2).oyVer(1);
    const [aday1Oy, aday2Oy] = await secim.oyDurumu();
    expect(aday1Oy).to.equal(2);
    expect(aday2Oy).to.equal(0);
  });

  // Test 7: Sözleşmeyi oluşturan hesabın dışında bir hesap oy vermeyi sonlandırmaya çalıştığında başarısızlıkla sonuçlanıyor mu?
  it("Sozlesmeyi olusturan hesabin disinda bir hesap oy vermeyi sonlandirmaya calistiginda basarisizlikla sonuclaniyor mu?", async function () {
    await expect(secim.connect(secmen1).secimiSonlandir()).to.be.revertedWith("Bu islemi sadece sozlesme sahibi yapabilir");
  });

  // Test 8: Daha önce oy kullanmamış bir seçmen oy verme sonlandırıldıktan sonra oy vermeye çalıştığında başarısızlıkla sonuçlanıyor mu?
  it("Daha once oy kullanmamis bir secmen oy verme sonlandirildiktan sonra oy vermeye calistiginda basarisizlikla sonuclaniyor mu?", async function () {
    await secim.secimiSonlandir();
    await expect(secim.connect(secmen1).oyVer(1)).to.be.revertedWith("Secim sonuclandirildi, oy verilemez");
  });
});