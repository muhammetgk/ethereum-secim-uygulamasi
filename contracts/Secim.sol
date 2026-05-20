// SPDX-License-Identifier: MIT
pragma solidity 0.8.29;

contract Secim {
    // Seçmen yapısı
    struct Secmen {
        address adres;
        bool oyKullandiMi;
    }

    // Seçmen dizisi (5 adet seçmen)
    Secmen[5] public secmenler;

    // Adaylara verilen oyların sayaçları
    uint32 public aday1OySayisi;
    uint32 public aday2OySayisi;

    // Seçimin aktif olup olmadığı
    bool public secimDevamEdiyor;

    // Sözleşme sahibi
    address public sahip;

    // Constructor
    constructor(address[5] memory _secmenAdresleri) {
        sahip = msg.sender;
        secimDevamEdiyor = true;

        // Seçmen dizisini ilklendir
        for (uint i = 0; i < 5; i++) {
            secmenler[i] = Secmen(_secmenAdresleri[i], false);
        }
    }

    // Sadece sözleşme sahibinin çalıştırabileceği modifikator
    modifier sadeceSahip() {
        require(msg.sender == sahip, "Bu islemi sadece sozlesme sahibi yapabilir");
        _;
    }

    // Oy verme işlemi
    function oyVer(uint _adayNo) public {
        require(secimDevamEdiyor, "Secim sonuclandirildi, oy verilemez");
        require(_adayNo == 1 || _adayNo == 2, "Gecersiz aday numarasi");
        
        // Gönderen adresin yetkili seçmen olup olmadığını kontrol et
        bool yetkiliSecmen = false;
        uint secmenIndeks = 0;
        
        for (uint i = 0; i < secmenler.length; i++) {
            if (secmenler[i].adres == msg.sender) {
                yetkiliSecmen = true;
                secmenIndeks = i;
                break;
            }
        }
        
        require(yetkiliSecmen, "Yetkili secmen degilsiniz");
        require(!secmenler[secmenIndeks].oyKullandiMi, "Zaten oy kullandiniz");
        
        // Seçmenin oy kullandığını kaydet
        secmenler[secmenIndeks].oyKullandiMi = true;
        
        // İlgili adayın oyunu artır
        if (_adayNo == 1) {
            aday1OySayisi++;
        } else {
            aday2OySayisi++;
        }
    }

    // Adayların oy durumunu döndüren fonksiyon
    function oyDurumu() public view returns (uint32, uint32) {
        return (aday1OySayisi, aday2OySayisi);
    }

    // Seçimi sonlandırma fonksiyonu
    function secimiSonlandir() public sadeceSahip {
        secimDevamEdiyor = false;
    }
}