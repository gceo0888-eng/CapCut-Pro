document.addEventListener("DOMContentLoaded", () => {
    // 1. Loading Screen Simulation
    const loadingScreen = document.getElementById("loading-screen");
    
    setTimeout(() => {
        loadingScreen.classList.add("fade-out");
    }, 1200);

    // 2. Bottom Navigation Tab Switching
    const navItems = document.querySelectorAll(".bottom-nav .nav-item");
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            navItems.forEach(nav => nav.classList.remove("active"));
            item.classList.add("active");
            
            const target = item.getAttribute("data-target");
            console.log(`Berpindah ke tab: ${target}`);
        });
    });

    // 3. Project Filter Tabs (Proyek, Dihasilkan, Ruang, Galeri)
    const libraryTabs = document.querySelectorAll(".tabs-filter .tab");
    libraryTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            libraryTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
        });
    });

    // Sub-filter chips (Semua, Video, Foto, Template)
    const chips = document.querySelectorAll(".sub-filter-chips .chip");
    chips.forEach(chip => {
        chip.addEventListener("click", () => {
            chips.forEach(c => c.classList.remove("active"));
            chip.classList.add("active");
        });
    });

    // 4. Modal Popup Handling (Video Baru / Buat Proyek)
    const modalOverlay = document.getElementById("project-modal");
    const btnNewVideo = document.getElementById("btn-new-video");
    const btnCreateEmpty = document.getElementById("btn-create-empty");
    const closeModal = document.getElementById("close-modal");

    function openModal() {
        modalOverlay.classList.add("active");
    }

    function closeModalFn() {
        modalOverlay.classList.remove("active");
    }

    if (btnNewVideo) btnNewVideo.addEventListener("click", openModal);
    if (btnCreateEmpty) btnCreateEmpty.addEventListener("click", openModal);
    if (closeModal) closeModal.addEventListener("click", closeModalFn);

    // Tutup modal jika klik di luar kartu
    modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) {
            closeModalFn();
        }
    });

    // Aksi tombol dalam modal
    const btnSelectMedia = document.getElementById("btn-select-media");
    const btnBlankCanvas = document.getElementById("btn-blank-canvas");

    if (btnSelectMedia) {
        btnSelectMedia.addEventListener("click", () => {
            alert("Membuka galeri media perangkat (Simulasi UI CapCut)...");
            closeModalFn();
        });
    }

    if (btnBlankCanvas) {
        btnBlankCanvas.addEventListener("click", () => {
            alert("Membuka editor kanvas kosong (Simulasi UI CapCut)...");
            closeModalFn();
        });
    }
});
