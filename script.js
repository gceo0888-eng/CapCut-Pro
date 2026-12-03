document.addEventListener("DOMContentLoaded", () => {
    // 1. Loading Screen (Hilang otomatis setelah 1 detik tanpa stuck)
    const loadingScreen = document.getElementById("loading-screen");
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.classList.add("fade-out");
        }
    }, 1000);

    // 2. Navigasi Bawah (Tab Switching: Edit, Template, Lab AI, Pustaka, Saya)
    const navItems = document.querySelectorAll(".bottom-nav .nav-item");
    const tabPanes = document.querySelectorAll(".tab-pane");
    const fabCreate = document.getElementById("fab-create");

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            navItems.forEach(nav => nav.classList.remove("active"));
            item.classList.add("active");

            const targetId = item.getAttribute("data-target");
            tabPanes.forEach(pane => {
                pane.classList.remove("active");
                if (pane.id === targetId) {
                    pane.classList.add("active");
                }
            });

            // Tampilkan tombol FAB (+) hanya di tab Edit (Beranda)
            if (targetId === "pane-edit") {
                fabCreate.style.display = "block";
            } else {
                fabCreate.style.display = "none";
            }
        });
    });

    // 3. Modal Popup Buat Proyek Baru
    const modalOverlay = document.getElementById("create-modal");
    const btnOpenModal = document.getElementById("btn-open-modal");
    const fabBtn = document.getElementById("fab-create");

    function openModal() {
        modalOverlay.classList.add("active");
    }

    function closeModal() {
        modalOverlay.classList.remove("active");
    }

    if (btnOpenModal) btnOpenModal.addEventListener("click", openModal);
    if (fabBtn) fabBtn.addEventListener("click", openModal);

    modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Aksi klik opsi di modal
    const modalVideoBaru = document.getElementById("modal-video-baru");
    const modalEditFoto = document.getElementById("modal-edit-foto");

    if (modalVideoBaru) {
        modalVideoBaru.addEventListener("click", () => {
            alert("Membuka galeri untuk Video Baru...");
            closeModal();
        });
    }

    if (modalEditFoto) {
        modalEditFoto.addEventListener("click", () => {
            alert("Membuka editor foto Seedream 5.5...");
            closeModal();
        });
    }
});
