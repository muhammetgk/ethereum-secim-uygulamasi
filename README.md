# Ethereum Seçim Uygulaması

Ethereum blockchain üzerinde çalışan merkezi olmayan (decentralized) bir seçim/oylama uygulaması. Akıllı sözleşme Solidity ile yazılmış, frontend React ile geliştirilmiştir.

## Özellikler

- Blockchain üzerinde şeffaf ve değiştirilemez oy kaydı
- Solidity ile yazılmış `Secim.sol` akıllı sözleşmesi
- Yetkilendirilmiş seçmen kontrolü (5 seçmen adresi)
- Çift aday desteği ile gerçek zamanlı oy sayımı
- React frontend ile MetaMask entegrasyonu
- Hardhat ile yerel test ortamı

## Teknoloji Yığını

| Katman | Teknoloji |
|--------|-----------|
| Smart Contract | Solidity 0.8.29 |
| Blockchain Framework | Hardhat 2.x |
| Frontend | React |
| Ethereum Kütüphanesi | ethers.js 5.x |
| Test | Chai + Hardhat Waffle |
| Cüzdan | MetaMask |

## Proje Yapısı

```
ethereum-secim-uygulamasi/
├── contracts/
│   └── Secim.sol          # Ana akıllı sözleşme
├── frontend/
│   ├── src/
│   │   ├── App.js         # Ana React bileşeni
│   │   └── index.js       # Giriş noktası
│   └── package.json
├── ignition/              # Hardhat Ignition deployment modülleri
├── test/                  # Sözleşme testleri
└── hardhat.config.js      # Hardhat yapılandırması
```

## Akıllı Sözleşme

`Secim.sol` sözleşmesi şu işlevleri sağlar:

- **`oyVer(uint _adayNo)`** — Yetkili seçmen oy kullanır (1 veya 2)
- **`oyDurumu()`** — Anlık oy sayılarını döndürür
- **`secimiSonlandir()`** — Sadece sözleşme sahibi çağırabilir

## Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Yerel Hardhat ağını başlat
npx hardhat node

# Sözleşmeyi deploy et (yeni terminal)
npx hardhat ignition deploy ./ignition/modules/ --network localhost

# Frontend'i başlat
cd frontend
npm install
npm start
```

## Nasıl Çalışır

1. MetaMask cüzdanınızı yerel Hardhat ağına bağlayın
2. Sözleşme deploy edildiğinde 5 seçmen adresi belirlenir
3. Her yetkili seçmen yalnızca bir kez oy kullanabilir
4. Oy sonuçları blockchain üzerinde şeffaf biçimde görüntülenir
5. Seçim sahibi (`sahip`) seçimi istedği zaman sonlandırabilir
