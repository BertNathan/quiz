class Karyawan {
  constructor(nama, gaji) {
    this.nama = nama;
    this.gaji = gaji;
  }

  hitungBonus() {
    return 0;
  }
}

class KaryawanTetap extends Karyawan {
  hitungBonus() {
    return this.gaji * 0.1;
  }
}

class KaryawanKontrak extends Karyawan {
  hitungBonus() {
    return this.gaji * 0.05;
  }
}

let karyawan1 = new KaryawanTetap("Budi", 8000000);
let karyawan2 = new KaryawanKontrak("Sita", 6000000);

let totalBonus = 0;

let bonus1 = karyawan1.hitungBonus();
console.log(`${karyawan1.nama} mendapatkan bonus sebesar Rp${bonus1}`);
totalBonus += bonus1;

let bonus2 = karyawan2.hitungBonus();
console.log(`${karyawan2.nama} mendapatkan bonus sebesar Rp${bonus2}`);
totalBonus += bonus2;

console.log(`\nTotal bonus seluruh karyawan: Rp${totalBonus}`);
