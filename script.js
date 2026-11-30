// 1. Data Profil (Bentuk Object)
const profileData = {
    name: "Rizky Eka",
    bio: "Blalala",
    image: "./profile.png"
};

// 2. Daftar Link (Bentuk Array of Object)
const linksData = [
    {
        title: "Github Portofolio",
        url: "https://github.com/RizkyEka-Pratama",
        icon: "fa-brands fa-github",
        highlight: false
    },
    {
        title: "LinkedIdin Profile",
        url: "https://www.linkedin.com/in/rizky-eka-pratama-b32a03336/",
        icon: "fa-brands fa-linkedin",
        highlight: false
    },
    {
        title: "Kolaborasi / Kontak Email",
        url: "mailto:triyooppo@Gmail.com",
        icon: "fa-brands fa-envelope",
        highlight: true
    }
];
// Render Profile 
const profileContainer = document.getElementById('profile-container');
document.title = `LinkTree - ${profileData.name}`;

profileContainer.innerHTML = `
<img src="${profileData.image}" alt="Foto Profil ${profileData.name}" class="image" width="100px" height="100px">
<h1 class="name">${profileData.name}</h1>
<p class="bio">${profileData.bio}</p>
`;

// Render Daftar Link dengan .forEach()
const linksContainer = document.getElementById('links-container');

linksData.forEach((link) => {
    const anchor = document.createElement('a');
    anchor.href = link.url;
    anchor.className = link.highlight ? 'link-card highlight' : 'link-card';

    if (!link.url.startsWith('mailto:')) {
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
    }
    anchor.innerHTML = `
    <i class="${link.icon}"></i>
    <span>${link.title}</span>
    `;

    linksContainer.appendChild(anchor);
});

// Set tahun otomatis di footer
document.getElementById('year').textContent = new Date().getFullYear();

// Dark / Light Mode + localStorage
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');
const body = document.body;

if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
}

themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');

    if (isDark) {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'light');
    }
});

// Copy Link & Toast Notification
const shareBtn = document.getElementById('share-btn');
const toast = document.getElementById('toast');


shareBtn.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(window.location.href);

        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);

    } catch (error) {
        console.error('Gagal menyalin link:', error);
        alert('Gagal menyalin link!');
    }
});
