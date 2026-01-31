// 1.fungsi untuk mobile menu (HAMBERGER)
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');

// saad tombol hamberger diklik
hamburgerBtn.addEventListener('click', () => {
    // toggle class.hidden (jika ada dihapus,jika tidak ada ditambahkan)
    mobileMenu.classList.toggle("hidden");
});

// fungsi tambahan:tutup menu saat menu link di klik(di panggil di HTML onclick)
function toggleMenu() {
    mobileMenu.classList.add('hidden');
}

// fungsi untuk kontak form
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit',function (e){

    e.preventDefault();

    // ambil nilai dari input
    const nama=document.getElementById('namaInput').ariaValueMax;
    

    // tampilan alert sederhana
    alert('Terima kasih ${nama}1` pesan anda telah terkirim (Simulasi).');

    // reset form menjadi sederhana
    contactForm.reset();
});

// efek nafbar saat scroll
window.addEventListener('scroll', () =>{
    const navbar = document.getElementById('navbar');
    if(window.scrolly > 50) {
        navbar.classList.add('shadow-lg');

    }else{
        navbar.classList.remove('shadow-lg');

    }
});