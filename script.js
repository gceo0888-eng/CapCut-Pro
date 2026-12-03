// Fungsi Navigasi Bawah
function switchTab(tabName, element) {
    // 1. Sembunyikan semua konten tab
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // 2. Tampilkan tab yang dipilih
    document.getElementById('tab-' + tabName).classList.add('active');

    // 3. Atur status active di bottom nav
    document.querySelectorAll('.nav-item').forEach(nav => {
        nav.classList.remove('active');
    });
    element.classList.add('active');
}

// Fungsi Custom Alert (Biar gak pake alert bawaan browser yang jelek)
function showAlert(message) {
    const alertBox = document.getElementById('custom-alert');
    const alertText = document.getElementById('alert-text');
    
    alertText.innerText = message;
    alertBox.style.display = 'block';
    
    setTimeout(() => {
        alertBox.style.display = 'none';
    }, 1500);
}

// Logika kecil buat filter tab di Template (biar ada interaksinya)
document.querySelectorAll('.t-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        document.querySelectorAll('.t-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
    });
});

// Logika filter di Pustaka
document.querySelectorAll('.lib-filters button').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.lib-filters button').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});
