/* ============ 作品数据 ============ */
const photos = [
  {
    id: 1,
    category: 'portrait',
    categoryName: '人像写真',
    title: '午后的光',
    size: 'tall',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&q=85'
  },
  {
    id: 2,
    category: 'light',
    categoryName: '光影艺术',
    title: '窗边剪影',
    size: 'wide',
    url: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1400&q=85'
  },
  {
    id: 3,
    category: 'portrait',
    categoryName: '人像写真',
    title: '静谧时分',
    size: 'normal',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900&q=85'
  },
  {
    id: 4,
    category: 'travel',
    categoryName: '旅途拾光',
    title: '远方的风',
    size: 'normal',
    url: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&q=85'
  },
  {
    id: 5,
    category: 'portrait',
    categoryName: '人像写真',
    title: '温柔注视',
    size: 'normal',
    url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=85'
  },
  {
    id: 6,
    category: 'still',
    categoryName: '静物之美',
    title: '花与光',
    size: 'half',
    url: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1000&q=85'
  },
  {
    id: 7,
    category: 'light',
    categoryName: '光影艺术',
    title: '光影之舞',
    size: 'half',
    url: 'https://images.unsplash.com/photo-1494548162494-384bba4ab999?w=1000&q=85'
  },
  {
    id: 8,
    category: 'travel',
    categoryName: '旅途拾光',
    title: '山间晨雾',
    size: 'normal',
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=85'
  },
  {
    id: 9,
    category: 'portrait',
    categoryName: '人像写真',
    title: '晴天',
    size: 'normal',
    url: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=900&q=85'
  },
  {
    id: 10,
    category: 'still',
    categoryName: '静物之美',
    title: '静物时光',
    size: 'tall',
    url: 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=900&q=85'
  },
  {
    id: 11,
    category: 'light',
    categoryName: '光影艺术',
    title: '金色时刻',
    size: 'normal',
    url: 'https://images.unsplash.com/photo-1472120435266-53107fd0c44a?w=900&q=85'
  },
  {
    id: 12,
    category: 'travel',
    categoryName: '旅途拾光',
    title: '海边漫步',
    size: 'normal',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=85'
  }
];

/* ============ DOM 元素 ============ */
const galleryGrid = document.getElementById('galleryGrid');
const filters = document.getElementById('filters');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCategory = document.getElementById('lightboxCategory');
const header = document.getElementById('header');
const nav = document.getElementById('nav');
const menuToggle = document.getElementById('menuToggle');
const loader = document.getElementById('loader');

let currentFilter = 'all';
let currentIndex = 0;
let visiblePhotos = [...photos];

/* ============ 生成作品网格 ============ */
function renderGallery(filter = 'all') {
  galleryGrid.innerHTML = '';
  const filtered = filter === 'all' ? photos : photos.filter(p => p.category === filter);
  visiblePhotos = filtered;

  filtered.forEach((photo, index) => {
    const item = document.createElement('div');
    item.className = `gallery-item size-${photo.size}`;
    item.dataset.index = index;
    item.dataset.category = photo.category;
    item.innerHTML = `
      <div class="gallery-item-inner">
        <img src="${photo.url}" alt="${photo.title}" loading="lazy" />
        <div class="gallery-item-zoom">+</div>
        <div class="gallery-item-overlay">
          <span class="gallery-item-category">${photo.categoryName}</span>
          <h3 class="gallery-item-title">${photo.title}</h3>
        </div>
      </div>
    `;
    item.addEventListener('click', () => openLightbox(index));
    galleryGrid.appendChild(item);
  });

  // 触发入场动画
  setTimeout(() => {
    const items = galleryGrid.querySelectorAll('.gallery-item');
    items.forEach((item, i) => {
      setTimeout(() => item.classList.add('visible'), i * 60);
    });
  }, 50);
}

/* ============ 分类筛选 ============ */
filters.addEventListener('click', (e) => {
  if (!e.target.classList.contains('filter-btn')) return;

  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  e.target.classList.add('active');
  currentFilter = e.target.dataset.filter;
  renderGallery(currentFilter);
});

/* ============ 灯箱 ============ */
function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const photo = visiblePhotos[currentIndex];
  lightboxImg.src = photo.url.replace('w=900', 'w=1400').replace('w=1000', 'w=1400');
  lightboxImg.alt = photo.title;
  lightboxTitle.textContent = photo.title;
  lightboxCategory.textContent = photo.categoryName;
}

function navigateLightbox(dir) {
  currentIndex = (currentIndex + dir + visiblePhotos.length) % visiblePhotos.length;
  updateLightbox();
}

document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev').addEventListener('click', () => navigateLightbox(-1));
document.getElementById('lightboxNext').addEventListener('click', () => navigateLightbox(1));
document.querySelector('.lightbox-backdrop').addEventListener('click', closeLightbox);

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') navigateLightbox(-1);
  if (e.key === 'ArrowRight') navigateLightbox(1);
});

/* ============ 导航滚动效果 ============ */
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // 滚动高亮当前导航
  const sections = ['home', 'gallery', 'about', 'contact'];
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 200) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
});

/* ============ 移动端菜单 ============ */
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  nav.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ============ 滚动显现动画 ============ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ============ 数字滚动动画 ============ */
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numEl = entry.target;
      const target = parseInt(numEl.dataset.count);
      const duration = 1500;
      const start = performance.now();
      const animate = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        numEl.textContent = Math.floor(ease * target);
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
      statsObserver.unobserve(numEl);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => statsObserver.observe(el));

/* ============ 平滑滚动（兼容） ============ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ============ 初始化 ============ */
function init() {
  renderGallery('all');

  // 模拟加载完成后隐藏 loader
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 600);
  });

  // 兜底：即使图片未全部加载也隐藏 loader
  setTimeout(() => loader.classList.add('hidden'), 2500);
}

init();
