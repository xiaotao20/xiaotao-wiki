// Tao Wiki — 深空极光青蓝交互特效脚本

(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let canvasRunning = false;
  let stars = [];
  let meteors = [];

  // 1. 极光背景与星尘流星 Canvas（仅深色模式显现，且避开中心正文干扰）
  function ensureAmbientLayers() {
    if (!document.getElementById('tao-ambient-bg')) {
      const ambient = document.createElement('div');
      ambient.id = 'tao-ambient-bg';
      ambient.setAttribute('aria-hidden', 'true');
      document.body.prepend(ambient);
    }

    if (!prefersReducedMotion && !document.getElementById('tao-space-canvas')) {
      const canvas = document.createElement('canvas');
      canvas.id = 'tao-space-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.prepend(canvas);
      startSpaceCanvas(canvas);
    }
  }

  function startSpaceCanvas(canvas) {
    if (canvasRunning) return;
    canvasRunning = true;
    const ctx = canvas.getContext('2d');

    function initStars() {
      const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 19000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.15 + 0.3,
        alpha: Math.random() * 0.42 + 0.08,
        speed: Math.random() * 0.006 + 0.002,
        phase: Math.random() * Math.PI * 2
      }));
    }

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    }

    function spawnMeteor() {
      if (!document.documentElement.classList.contains('dark')) return;
      if (document.hidden) return;
      // 流星优先从屏幕顶部与左右外缘生成，保持中央阅读区纯净
      const fromRight = Math.random() > 0.35;
      meteors.push({
        x: fromRight ? canvas.width * (0.68 + Math.random() * 0.34) : canvas.width * (Math.random() * 0.32),
        y: Math.random() * canvas.height * 0.32,
        vx: -3.0 - Math.random() * 2.0,
        vy: 1.9 + Math.random() * 1.3,
        alpha: 0.62
      });
    }

    function tick(t) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (document.documentElement.classList.contains('dark')) {
        for (const s of stars) {
          const twinkle = s.alpha + Math.sin(t * s.speed + s.phase) * 0.16;
          ctx.fillStyle = `rgba(186, 230, 253, ${Math.max(0.04, twinkle)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }

        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 14, m.y - m.vy * 14);
          grad.addColorStop(0, `rgba(56, 189, 248, ${m.alpha})`);
          grad.addColorStop(0.5, `rgba(129, 140, 248, ${m.alpha * 0.55})`);
          grad.addColorStop(1, 'rgba(56, 189, 248, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(m.x - m.vx * 14, m.y - m.vy * 14);
          ctx.stroke();

          m.x += m.vx;
          m.y += m.vy;
          m.alpha -= 0.007;
          if (m.alpha <= 0) meteors.splice(i, 1);
        }
      }

      requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();
    setInterval(spawnMeteor, 2800);
    requestAnimationFrame(tick);
  }

  // 2. 顶部霓虹阅读进度条
  function ensureReadingProgress() {
    let bar = document.getElementById('tao-reading-progress');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'tao-reading-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bar);
    }

    function updateProgress() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 40 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.width = pct.toFixed(2) + '%';
      bar.style.opacity = pct > 0.5 ? '1' : '0';
    }

    if (!window.__taoScrollBound) {
      window.addEventListener('scroll', updateProgress, { passive: true });
      window.__taoScrollBound = true;
    }
    updateProgress();
  }

  // 3. 卡片鼠标追踪聚光灯 (Spotlight Hover)
  function bindSpotlightCards() {
    if (window.__taoSpotlightBound) return;
    window.__taoSpotlightBound = true;

    document.addEventListener('mousemove', function (e) {
      const target = e.target.closest('.card, [data-component-part="card"]');
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--mouse-x', (e.clientX - rect.left) + 'px');
      target.style.setProperty('--mouse-y', (e.clientY - rect.top) + 'px');
    }, { passive: true });
  }

  // 4. 页面切换微动效
  function triggerEnterAnimation() {
    if (prefersReducedMotion) return;
    const target = document.getElementById('content-area') || document.getElementById('content');
    if (!target) return;
    target.classList.remove('tao-enter');
    void target.offsetWidth;
    target.classList.add('tao-enter');
  }

  // 顶部下拉菜单的子项名称
  function getSubmenuName(path) {
    if (path.startsWith('/programming/java')) return 'Java'
    if (path.startsWith('/programming/python')) return 'Python'
    const submenus = {
      '/ai/overview': '大模型基础',
      '/ai/llm-basics': '大模型基础',
      '/ai/langchain': 'LangChain',
      '/ai/langgraph': 'LangGraph',
      '/ai/skills': '工具（Skill）',
      '/ai/prompt-engineering': '提示词'
    };
    return submenus[path] || null;
  }

  // 5. 页面面包屑：补充当前页面来自哪个顶部菜单
  function ensureBreadcrumb() {
    const header = document.getElementById('header');
    if (!header) return;

    const path = window.location.pathname;
    const tabs = [
      { prefix: '/programming', name: '编程', href: '/programming/overview' },
      { prefix: '/ai', name: '人工智能', href: '/ai/overview' },
      { prefix: '/study', name: '学习笔记', href: '/study/overview' }
    ];
    const tab = tabs.find(t => path.startsWith(t.prefix)) || { name: '首页', href: '/' };
    const submenu = getSubmenuName(path);

    let nav = header.querySelector('nav[aria-label="Breadcrumb"]');
    if (!nav) {
      nav = document.createElement('nav');
      nav.setAttribute('aria-label', 'Breadcrumb');
      const ol = document.createElement('ol');
      ol.className = 'breadcrumb-list flex flex-row items-center gap-1.5 list-none m-0 p-0';
      nav.appendChild(ol);
      const mount = header.firstElementChild || header;
      mount.insertBefore(nav, mount.firstChild);
    }

    const ol = nav.querySelector('ol');
    if (!ol) return;

    let li = ol.querySelector('[data-tao-tab]');
    if (!li) {
      li = document.createElement('li');
      li.setAttribute('data-tao-tab', 'true');
      li.className = 'breadcrumb-item inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400';
      li.innerHTML = '<a class="tao-breadcrumb-link" href=""></a>';
      ol.insertBefore(li, ol.firstChild);
    }
    const link = li.querySelector('a');
    link.href = tab.href;
    link.textContent = tab.name;

    // Mintlify 自带的分组项（如 Java、JVM）
    const groupItems = [...ol.children].filter(child => child !== li && !child.hasAttribute('data-tao-submenu'));

    // 下拉菜单页面没有分组项，补一个子菜单项
    let subLi = ol.querySelector('[data-tao-submenu]');
    if (submenu && groupItems.length === 0) {
      if (!subLi) {
        subLi = document.createElement('li');
        subLi.setAttribute('data-tao-submenu', 'true');
        subLi.className = 'breadcrumb-item inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400';
        ol.insertBefore(subLi, li.nextSibling);
      }
      subLi.textContent = submenu;
    } else if (subLi) {
      subLi.remove();
      subLi = null;
    }

    // 后面还有面包屑项时才显示分隔符
    const sep = li.querySelector('.tao-breadcrumb-sep');
    const hasNext = [...ol.children].some(child => child !== li);
    if (hasNext && !sep) {
      const span = document.createElement('span');
      span.className = 'tao-breadcrumb-sep';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = '/';
      li.appendChild(span);
    } else if (!hasNext && sep) {
      sep.remove();
    }
  }

  // 6. 侧边栏顶部显示当前下拉菜单的名称
  function ensureSidebarSubmenuTitle() {
    const sidebar = document.getElementById('sidebar-content') || document.querySelector('[data-layout-item="sidebar"]');
    if (!sidebar) return;
    const content = sidebar.querySelector('[data-component-part="scroll-area-content"]');
    if (!content) return;

    const submenu = getSubmenuName(window.location.pathname);
    let header = content.querySelector('[data-tao-sidebar-title]');

    if (!submenu) {
      if (header) header.remove();
      return;
    }

    const firstGroup = content.querySelector('ul.sidebar-group');
    if (!firstGroup) return;

    if (!header) {
      header = document.createElement('div');
      header.setAttribute('data-tao-sidebar-title', 'true');
      header.className = 'sidebar-group-header flex items-center gap-2.5 pl-4 mb-3.5 lg:mb-2.5 font-semibold text-gray-900 dark:text-gray-200 text-xs';
      header.innerHTML = '<h3 class="sidebar-title text-[length:inherit] font-[inherit] leading-[inherit]"><span></span></h3>';
      firstGroup.parentNode.insertBefore(header, firstGroup);
    }

    const label = header.querySelector('span');
    if (label) label.textContent = submenu;
  }

  function initAll() {
    ensureAmbientLayers();
    ensureReadingProgress();
    bindSpotlightCards();
    triggerEnterAnimation();
    ensureBreadcrumb();
    ensureSidebarSubmenuTitle();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  window.addEventListener('mintlify:navigate', initAll);
})();
