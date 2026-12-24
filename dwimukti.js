/* =========================================================
   UNIVERSITAS DWIMUKTI
   MAIN JAVASCRIPT
   Untuk index.html dan pendaftaran.html
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  /* =====================================================
       1. NAVBAR SCROLL EFFECT
    ===================================================== */

  const navbar = document.querySelector(".navbar");

  function handleNavbarScroll() {
    if (!navbar) return;

    if (window.scrollY > 50) {
      navbar.classList.add("navbar-scrolled");
    } else {
      navbar.classList.remove("navbar-scrolled");
    }
  }

  window.addEventListener("scroll", handleNavbarScroll);
  handleNavbarScroll();

  /* =====================================================
       2. MOBILE NAVBAR AUTO CLOSE
    ===================================================== */

  const navbarMenu = document.querySelector("#navbarMenu");
  const navbarLinks = document.querySelectorAll(
    ".navbar .nav-link, .navbar .btn-gold",
  );

  navbarLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (
        navbarMenu &&
        navbarMenu.classList.contains("show") &&
        typeof bootstrap !== "undefined"
      ) {
        const collapse = bootstrap.Collapse.getOrCreateInstance(navbarMenu);

        collapse.hide();
      }
    });
  });

  /* =====================================================
       3. SCROLL REVEAL ANIMATION
    ===================================================== */

  const revealElements = document.querySelectorAll(
    ".faculty-card, " +
      ".facility-card, " +
      ".news-card, " +
      ".profile-image, " +
      ".profile-content, " +
      ".stat-item",
  );

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.animate(
              [
                {
                  opacity: 0,
                  transform: "translateY(25px)",
                },
                {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              ],
              {
                duration: 650,
                easing: "ease-out",
                fill: "both",
              },
            );

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      },
    );

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });
  }

  /* =====================================================
       4. STATISTICS COUNTER
    ===================================================== */

  const statisticNumbers = document.querySelectorAll(".stat-item h2");

  function animateCounter(element) {
    const originalText = element.textContent.trim();

    const number = parseInt(originalText.replace(/[^0-9]/g, ""), 10);

    if (isNaN(number)) return;

    const suffix = originalText.replace(/[0-9]/g, "");

    const duration = 1500;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;

      const progress = Math.min(elapsed / duration, 1);

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      const currentNumber = Math.floor(easedProgress * number);

      element.textContent = currentNumber + suffix;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = originalText;
      }
    }

    requestAnimationFrame(updateCounter);
  }

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.6,
      },
    );

    statisticNumbers.forEach(function (element) {
      counterObserver.observe(element);
    });
  }

  /* =====================================================
       5. ACTIVE NAVIGATION
    ===================================================== */

  const sections = document.querySelectorAll("section[id], footer[id]");

  const pageNavLinks = document.querySelectorAll('.navbar a[href^="#"]');

  function updateActiveNavigation() {
    let currentSection = "";

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 150;

      const sectionBottom = sectionTop + section.offsetHeight;

      if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
        currentSection = section.getAttribute("id");
      }
    });

    pageNavLinks.forEach(function (link) {
      link.classList.remove("active");

      const target = link.getAttribute("href");

      if (target === "#" + currentSection) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavigation);

  updateActiveNavigation();

  /* =====================================================
       6. FOOTER COPYRIGHT YEAR
    ===================================================== */

  const yearElement = document.querySelector("#tahun");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  /* =====================================================
       7. FORM PENDAFTARAN
       Hanya berjalan jika form ditemukan.
    ===================================================== */

  const registrationForm = document.querySelector("#formPendaftaran");

  if (registrationForm) {
    /* ---------------------------------------------
           7A. MENGAMBIL ELEMEN FORM
        --------------------------------------------- */

    const namaInput = registrationForm.querySelector('[name="nama"]');

    const emailInput = registrationForm.querySelector('[name="email"]');

    const teleponInput = registrationForm.querySelector('[name="telepon"]');

    const genderInput = registrationForm.querySelector(
      '[name="jenis_kelamin"]',
    );

    const facultyInput = registrationForm.querySelector('[name="fakultas"]');

    const studyInput = registrationForm.querySelector('[name="program_studi"]');

    const addressInput = registrationForm.querySelector('[name="alamat"]');

    const agreementInput = registrationForm.querySelector(
      '[name="persetujuan"]',
    );

    /* ---------------------------------------------
           7B. DATA PROGRAM STUDI
        --------------------------------------------- */

    const studyPrograms = {
      "Fakultas Ilmu Komputer": [
        "Sistem Informasi",
        "Informatika",
        "Teknologi Informasi",
      ],

      "Fakultas Ilmu Pendidikan": [
        "Pendidikan Guru Sekolah Dasar",
        "Pendidikan Bahasa Inggris",
        "Pendidikan Matematika",
        "Pendidikan Bahasa Indonesia",
      ],

      "Fakultas Ekonomi": ["Manajemen", "Akuntansi"],

      "Fakultas Ilmu Hukum": [],

      "Fakultas Ilmu Kedokteran": ["Pendidikan Dokter"],
    };

    /* ---------------------------------------------
           7C. MEMBUAT PESAN STATUS FORM
        --------------------------------------------- */

    let statusMessage = registrationForm.querySelector("#statusPendaftaran");

    if (!statusMessage) {
      statusMessage = document.createElement("div");

      statusMessage.id = "statusPendaftaran";

      statusMessage.className = "alert d-none mb-4";

      statusMessage.setAttribute("role", "status");

      statusMessage.setAttribute("aria-live", "polite");

      registrationForm.prepend(statusMessage);
    }

    function showFormMessage(message, type) {
      statusMessage.textContent = message;

      statusMessage.className = "alert alert-" + type + " mb-4";

      statusMessage.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }

    function hideFormMessage() {
      statusMessage.className = "alert d-none mb-4";

      statusMessage.textContent = "";
    }

    /* ---------------------------------------------
           7D. MEMBUAT PILIHAN PROGRAM STUDI
        --------------------------------------------- */

    function updateStudyPrograms() {
      if (!facultyInput || !studyInput) return;

      const selectedFaculty = facultyInput.value;

      const programs = studyPrograms[selectedFaculty] || [];

      // Menghapus pilihan sebelumnya

      studyInput.innerHTML = "";

      // Jika fakultas belum dipilih

      if (selectedFaculty === "") {
        const defaultOption = document.createElement("option");

        defaultOption.value = "";

        defaultOption.textContent = "Pilih Program Studi";

        studyInput.appendChild(defaultOption);

        studyInput.disabled = true;

        return;
      }

      // Jika fakultas belum memiliki program studi

      if (programs.length === 0) {
        const emptyOption = document.createElement("option");

        emptyOption.value = "";

        emptyOption.textContent = "Program Studi Belum Tersedia";

        studyInput.appendChild(emptyOption);

        studyInput.disabled = true;

        studyInput.setCustomValidity(
          "Program studi untuk fakultas ini belum tersedia.",
        );

        return;
      }

      // Membuat pilihan default

      const defaultOption = document.createElement("option");

      defaultOption.value = "";

      defaultOption.textContent = "Pilih Program Studi";

      studyInput.appendChild(defaultOption);

      // Memasukkan program studi sesuai fakultas

      programs.forEach(function (program) {
        const option = document.createElement("option");

        option.value = program;

        option.textContent = program;

        studyInput.appendChild(option);
      });

      studyInput.disabled = false;

      studyInput.setCustomValidity("");
    }

    /* ---------------------------------------------
           7E. EVENT PERUBAHAN FAKULTAS
        --------------------------------------------- */

    if (facultyInput && studyInput) {
      facultyInput.addEventListener("change", function () {
        updateStudyPrograms();

        studyInput.value = "";

        studyInput.classList.remove("is-invalid", "is-valid");

        hideFormMessage();
      });

      // Mengatur pilihan awal

      updateStudyPrograms();
    }

    /* ---------------------------------------------
           7F. VALIDASI NAMA
        --------------------------------------------- */

    function validateName() {
      if (!namaInput) return true;

      const name = namaInput.value.trim();

      if (name.length < 3) {
        namaInput.setCustomValidity("Nama lengkap minimal 3 karakter.");

        return false;
      }

      namaInput.setCustomValidity("");

      return true;
    }

    /* ---------------------------------------------
           7G. VALIDASI GMAIL
        --------------------------------------------- */

    function validateEmail() {
      if (!emailInput) return true;

      const email = emailInput.value.trim();

      const gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

      if (!gmailPattern.test(email)) {
        emailInput.setCustomValidity(
          "Gunakan alamat Gmail yang berakhiran @gmail.com.",
        );

        return false;
      }

      emailInput.setCustomValidity("");

      return true;
    }

    /* ---------------------------------------------
           7H. VALIDASI NOMOR TELEPON
        --------------------------------------------- */

    function validatePhone() {
      if (!teleponInput) return true;

      const phone = teleponInput.value.trim();

      const phonePattern = /^[0-9]{10,15}$/;

      if (!phonePattern.test(phone)) {
        teleponInput.setCustomValidity(
          "Nomor HP harus terdiri dari 10 sampai 15 digit angka.",
        );

        return false;
      }

      teleponInput.setCustomValidity("");

      return true;
    }

    /* ---------------------------------------------
           7I. VALIDASI ALAMAT
        --------------------------------------------- */

    function validateAddress() {
      if (!addressInput) return true;

      const address = addressInput.value.trim();

      if (address.length < 5) {
        addressInput.setCustomValidity("Alamat lengkap minimal 5 karakter.");

        return false;
      }

      addressInput.setCustomValidity("");

      return true;
    }

    /* ---------------------------------------------
           7J. VALIDASI FAKULTAS DAN PROGRAM STUDI
        --------------------------------------------- */

    function validateFaculty() {
      if (!facultyInput) return true;

      if (facultyInput.value === "") {
        facultyInput.setCustomValidity("Silakan pilih fakultas.");

        return false;
      }

      facultyInput.setCustomValidity("");

      return true;
    }

    function validateStudyProgram() {
      if (!studyInput) return true;

      if (studyInput.disabled) {
        studyInput.setCustomValidity(
          "Program studi untuk fakultas yang dipilih belum tersedia.",
        );

        return false;
      }

      if (studyInput.value === "") {
        studyInput.setCustomValidity("Silakan pilih program studi.");

        return false;
      }

      studyInput.setCustomValidity("");

      return true;
    }

    /* ---------------------------------------------
           7K. VALIDASI JENIS KELAMIN
        --------------------------------------------- */

    function validateGender() {
      if (!genderInput) return true;

      if (genderInput.value === "") {
        genderInput.setCustomValidity("Silakan pilih jenis kelamin.");

        return false;
      }

      genderInput.setCustomValidity("");

      return true;
    }

    /* ---------------------------------------------
           7L. VALIDASI PERSETUJUAN
        --------------------------------------------- */

    function validateAgreement() {
      if (!agreementInput) return true;

      if (!agreementInput.checked) {
        agreementInput.setCustomValidity(
          "Silakan centang persetujuan terlebih dahulu.",
        );

        return false;
      }

      agreementInput.setCustomValidity("");

      return true;
    }

    /* ---------------------------------------------
           7M. EVENT INPUT UNTUK VALIDASI LANGSUNG
        --------------------------------------------- */

    if (namaInput) {
      namaInput.addEventListener("input", function () {
        validateName();

        namaInput.classList.remove("is-invalid");

        hideFormMessage();
      });

      namaInput.addEventListener("blur", function () {
        if (!validateName()) {
          namaInput.classList.add("is-invalid");
        } else {
          namaInput.classList.remove("is-invalid");
        }
      });
    }

    if (emailInput) {
      emailInput.addEventListener("input", function () {
        validateEmail();

        emailInput.classList.remove("is-invalid");

        hideFormMessage();
      });

      emailInput.addEventListener("blur", function () {
        if (!validateEmail()) {
          emailInput.classList.add("is-invalid");
        } else {
          emailInput.classList.remove("is-invalid");
        }
      });
    }

    if (teleponInput) {
      teleponInput.addEventListener("input", function () {
        // Hanya menerima angka

        teleponInput.value = teleponInput.value.replace(/[^0-9]/g, "");

        validatePhone();

        teleponInput.classList.remove("is-invalid");

        hideFormMessage();
      });

      teleponInput.addEventListener("blur", function () {
        if (!validatePhone()) {
          teleponInput.classList.add("is-invalid");
        } else {
          teleponInput.classList.remove("is-invalid");
        }
      });
    }

    if (addressInput) {
      addressInput.addEventListener("input", function () {
        validateAddress();

        addressInput.classList.remove("is-invalid");

        hideFormMessage();
      });
    }

    if (genderInput) {
      genderInput.addEventListener("change", function () {
        validateGender();

        genderInput.classList.remove("is-invalid");

        hideFormMessage();
      });
    }

    if (studyInput) {
      studyInput.addEventListener("change", function () {
        validateStudyProgram();

        studyInput.classList.remove("is-invalid");

        hideFormMessage();
      });
    }

    if (agreementInput) {
      agreementInput.addEventListener("change", function () {
        validateAgreement();

        agreementInput.classList.remove("is-invalid");

        hideFormMessage();
      });
    }

    /* ---------------------------------------------
           7N. PROSES KIRIM FORMULIR
        --------------------------------------------- */

    registrationForm.addEventListener("submit", function (event) {
      // Mencegah halaman berpindah atau reload

      event.preventDefault();

      hideFormMessage();

      // Menjalankan semua validasi

      const isNameValid = validateName();

      const isEmailValid = validateEmail();

      const isPhoneValid = validatePhone();

      const isGenderValid = validateGender();

      const isFacultyValid = validateFaculty();

      const isStudyValid = validateStudyProgram();

      const isAddressValid = validateAddress();

      const isAgreementValid = validateAgreement();

      const allCustomValid =
        isNameValid &&
        isEmailValid &&
        isPhoneValid &&
        isGenderValid &&
        isFacultyValid &&
        isStudyValid &&
        isAddressValid &&
        isAgreementValid;

      // Jika ada data yang tidak valid

      if (!allCustomValid || !registrationForm.checkValidity()) {
        registrationForm.reportValidity();

        showFormMessage(
          "Pendaftaran belum dapat diproses. Silakan periksa kembali data yang kamu masukkan.",
          "danger",
        );

        // Menandai input yang salah

        registrationForm
          .querySelectorAll("input, select, textarea")
          .forEach(function (input) {
            if (input.willValidate && !input.checkValidity()) {
              input.classList.add("is-invalid");
            } else {
              input.classList.remove("is-invalid");
            }
          });

        return;
      }

      // Semua validasi berhasil

      const applicantName = namaInput.value.trim();

      const applicantFaculty = facultyInput.value;

      const applicantProgram = studyInput.value;

      showFormMessage(
        "Validasi berhasil! Terima kasih, " +
          applicantName +
          ". Data pendaftaran kamu telah diperiksa di browser. Namun, data belum disimpan ke database.",
        "success",
      );

      console.log("VALIDASI PENDAFTARAN BERHASIL");

      console.log("Nama:", applicantName);

      console.log("Email:", emailInput.value.trim());

      console.log("Nomor HP:", teleponInput.value.trim());

      console.log("Fakultas:", applicantFaculty);

      console.log("Program Studi:", applicantProgram);

      console.log("Jenis Kelamin:", genderInput.value);

      console.log("Alamat:", addressInput.value.trim());

      console.log("Status: Validasi berhasil, belum tersimpan ke database.");
    });

    /* ---------------------------------------------
           7O. MENCEGAH SPASI BERLEBIHAN PADA NAMA
        --------------------------------------------- */

    if (namaInput) {
      namaInput.addEventListener("blur", function () {
        namaInput.value = namaInput.value.trim().replace(/\s+/g, " ");
      });
    }
  }

  /* =====================================================
       8. PESAN CONSOLE
    ===================================================== */

  console.log(
    "%c UNIVERSITAS DWIMUKTI ",
    "background: #102A43; color: #E4B64D; padding: 10px; font-size: 16px; font-weight: bold;",
  );

  console.log("Website Universitas Dwimukti berhasil dimuat.");
});
