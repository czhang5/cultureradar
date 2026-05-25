/**
 * CultureRadar — 渲染 + 交互
 */
(function () {
  const D = window.CR_DATA;

  // ---------- 时间 ----------
  function tick() {
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    const t = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const el = document.getElementById('now');
    if (el) el.textContent = t;
  }
  tick();
  setInterval(tick, 1000);

  // ---------- Top 实时（与右侧上升趋势同款设计） ----------
  function renderTop() {
    const ul = document.getElementById('topList');
    if (!ul) return;
    // 取 8 条；若不足 8 条则用 trend 补齐
    const list = (D.topToday || []).slice(0, 8);
    while (list.length < 8 && D.trend[list.length - (D.topToday.length)]) {
      const t = D.trend[list.length - (D.topToday.length)];
      list.push({ title: t.name, tag: t.cat, delta: t.delta, up: true });
    }
    // 用 trend-list 的同款结构渲染，热度条数值用 delta 数字化
    ul.innerHTML = list.map((it, i) => {
      const num = parseInt(String(it.delta).replace(/[^\d]/g, ''), 10) || 0;
      const w = Math.max(20, Math.min(100, num * 2));
      return `
        <li>
          <span class="num">${i + 1}</span>
          <span class="ttl">${it.title}<small>${it.tag || ''}</small></span>
          <span class="bar"><i style="width:${w}%"></i></span>
          <span class="delta-tag ${it.up ? '' : 'down'}">${it.delta}</span>
        </li>
      `;
    }).join('');
  }
  renderTop();

  // ---------- 趋势 Top8 ----------
  function renderTrend() {
    const ol = document.getElementById('trendList');
    if (!ol) return;
    ol.innerHTML = D.trend.map((t, i) => `
      <li>
        <span class="num">${i + 1}</span>
        <span class="ttl">${t.name}<small>${t.cat}</small></span>
        <span class="bar"><i style="width:${t.heat}%"></i></span>
        <span class="delta-tag">${t.delta}</span>
      </li>
    `).join('');
  }
  renderTrend();

  // ---------- 四象限（仅当元素存在时渲染，已归档保留兼容） ----------
  function renderQuadrant() {
    const wrap = document.getElementById('quadrant');
    if (!wrap || !D.quadrant) return;
    const colorMap = { ip: '#FF5A5F', travel: '#00A699', gov: '#484848', platform: '#FC642D' };
    D.quadrant.forEach(p => {
      const dot = document.createElement('span');
      dot.className = 'q-dot';
      dot.style.left = `${p.x}%`;
      dot.style.top = `${100 - p.y}%`;
      dot.style.background = colorMap[p.type] || '#222';
      const size = 10 + p.x * 0.12;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      const tip = document.createElement('span');
      tip.className = 'q-dot__tip';
      tip.textContent = `${p.name} · 热${p.x} 契${p.y}`;
      dot.appendChild(tip);
      wrap.appendChild(dot);
    });
  }
  renderQuadrant();

  // ---------- IP 卡片 ----------
  function renderIp() {
    const grid = document.getElementById('ipGrid');
    if (!grid) return;
    grid.innerHTML = D.ipCards.map(c => `
      <article class="ip-card">
        <div class="ip-card__cover">
          <div class="img" style="background-image:url('${c.cover}')"></div>
          <span class="ip-card__badge">${c.cat}</span>
          <span class="ip-card__heat">🔥 ${c.heat}</span>
        </div>
        <div class="ip-card__body">
          <h3 class="ip-card__title">${c.name}</h3>
          <div class="ip-card__meta">
            <span>${c.region}</span><span class="sep">·</span><span>${c.audience}</span>
          </div>
          <div class="ip-card__row">
            <span class="ip-card__price">合作成本：<strong>${c.cost}</strong></span>
            <span class="ip-card__rating">${c.rating}</span>
          </div>
          <div class="ip-card__suggest"><b>联动建议：</b>${c.suggest}</div>
        </div>
      </article>
    `).join('');
  }
  renderIp();

  // ---------- 文旅（统一 ip-card 设计） ----------
  function renderTravel() {
    const grid = document.getElementById('travelGrid');
    if (!grid) return;
    grid.innerHTML = D.travel.map(t => {
      const fitNum = parseInt(String(t.fit).replace(/[^\d]/g, ''), 10) || 0;
      const ssvFlag = t.ssv ? '<span class="ip-card__feature ip-card__feature--ssv">SSV 合作推荐</span>' : '';
      const featuredCls = t.ssv ? ' ip-card--featured' : '';
      const linkAttrs = t.detailUrl
        ? ` data-href="${t.detailUrl}" tabindex="0" role="link" aria-label="${t.name} 查看详情"`
        : '';
      const linkCls = t.detailUrl ? ' ip-card--link' : '';
      const detailLink = t.detailUrl
        ? `<a class="ip-card__more" href="${t.detailUrl}">查看详情 →</a>`
        : '';
      return `
        <article class="ip-card${featuredCls}${linkCls}"${linkAttrs}>
          <div class="ip-card__cover">
            <div class="img" style="background-image:url('${t.cover}')"></div>
            <span class="ip-card__badge">${t.tag}</span>
            <span class="ip-card__heat ip-card__heat--teal">✦ 契合 ${fitNum}</span>
            ${ssvFlag}
          </div>
          <div class="ip-card__body">
            <h3 class="ip-card__title">${t.name}</h3>
            <div class="ip-card__meta">
              <span>📍 ${t.loc}</span><span class="sep">·</span><span>窗口 ${t.window}</span>
            </div>
            ${t.detailUrl ? `<div class="ip-card__row"><span></span>${detailLink}</div>` : ''}
            <div class="ip-card__suggest"><b>合作方向：</b>${t.pills.join(' · ')}</div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.ip-card[data-href]').forEach(card => {
      card.addEventListener('click', e => {
        if (e.target.closest('a')) return;
        window.location.href = card.dataset.href;
      });
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          window.location.href = card.dataset.href;
        }
      });
    });
  }
  renderTravel();

  // ---------- 政府 / 高校（统一 ip-card 设计） ----------
  function renderGov() {
    const grid = document.getElementById('govList');
    if (!grid) return;
    grid.innerHTML = D.gov.map(g => {
      const isEdu = g.org === '高校';
      const badge = isEdu ? `${g.flag} · 高校共建` : `${g.flag} · 政府窗口`;
      const heatCls = isEdu
        ? 'ip-card__heat--indigo'
        : (g.status === 'open' ? 'ip-card__heat--teal' : 'ip-card__heat--coral');

      const featuredCls = g.featured ? ' ip-card--featured' : '';
      const featuredFlag = g.featured ? '<span class="ip-card__feature">★ 重磅活动</span>' : '';
      const linkAttrs = g.detailUrl
        ? ` data-href="${g.detailUrl}" tabindex="0" role="link" aria-label="${g.title} 查看详情"`
        : '';
      const linkCls = g.detailUrl ? ' ip-card--link' : '';
      const detailLink = g.detailUrl
        ? `<a class="ip-card__more" href="${g.detailUrl}">查看详情 →</a>`
        : '';

      return `
        <article class="ip-card${featuredCls}${linkCls}"${linkAttrs}>
          <div class="ip-card__cover">
            <div class="img" style="background-image:url('${g.cover}')"></div>
            <span class="ip-card__badge">${badge}</span>
            <span class="ip-card__heat ${heatCls}">${g.statusText}</span>
            ${featuredFlag}
          </div>
          <div class="ip-card__body">
            <h3 class="ip-card__title">${g.title}</h3>
            <div class="ip-card__meta">
              <span>${g.time}</span><span class="sep">·</span><span>${g.contact}</span>
            </div>
            ${g.detailUrl ? `<div class="ip-card__row"><span></span>${detailLink}</div>` : ''}
            <div class="ip-card__suggest"><b>${isEdu ? '共建机会：' : '合作机会：'}</b>${g.desc}</div>
          </div>
        </article>
      `;
    }).join('');

    // 给带 data-href 的卡片绑定点击/键盘跳转
    grid.querySelectorAll('.ip-card[data-href]').forEach(card => {
      card.addEventListener('click', e => {
        // 如果点的就是内部 <a>，让原生跳转；否则手动跳转
        if (e.target.closest('a')) return;
        window.location.href = card.dataset.href;
      });
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          window.location.href = card.dataset.href;
        }
      });
    });
  }
  renderGov();

  // ---------- 视角 Tab 切换 ----------
  const VIEW_INTRO = {
    player: { ico: '🎮', t: '玩家视角',
      d: '从玩家出发，捕捉上升期的热门文化 IP（如三星堆、冰雪大世界），借势热度完成游戏联动。' },
    travel: { ico: '🏞️', t: '文旅视角',
      d: '从文旅出发，探索合适合作的文旅项目，提升游戏品牌调性、给玩家更丰富的线下体验。' },
    gov:    { ico: '🏛️', t: '政府 / 高校视角',
      d: '从政府与高校层面出发，对接区域推广规划、专项预算与高校研究/共建资源，借助带有倾斜激励性质的合作政策，与游戏方共同打造大事件或文化共创项目。' }
  };
  function switchView(key) {
    const intro = document.getElementById('viewIntro');
    const info = VIEW_INTRO[key];
    if (intro && info) {
      intro.innerHTML = `
        <span class="view-intro__ico">${info.ico}</span>
        <div>
          <b>${info.t}</b>
          <p>${info.d}</p>
        </div>
      `;
    }
    document.querySelectorAll('.view-pane').forEach(p => {
      p.hidden = (p.dataset.pane !== key);
    });
  }
  const viewTabs = document.getElementById('viewTabs');
  if (viewTabs) {
    viewTabs.addEventListener('click', e => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      viewTabs.querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
      btn.classList.add('chip--active');
      switchView(btn.dataset.v);
    });
    switchView('player');
  }

  // ---------- 平台话题（带时间周期） ----------
  const RANGE_LABEL = { realtime: '当日实时', d7: '过去 7 天', d30: '过去 1 个月' };
  let currentPlatform = 'douyin';
  let currentRange = 'd7';

  function renderPlatform() {
    const board = document.getElementById('platformBoard');
    if (!board) return;
    const data = D.platforms[currentPlatform];
    if (!data) return;
    const topics = data[currentRange] || data.d7 || [];
    const rangeText = RANGE_LABEL[currentRange];

    const rl = document.getElementById('rangeLabel');
    if (rl) rl.textContent = rangeText;

    board.innerHTML = `
      <div class="card__head" style="border:0;padding:0;margin-bottom:8px;">
        <h3>${data.label} · 文创话题热榜</h3>
        <span class="muted small">${rangeText}${currentRange === 'realtime' ? ' · 自动刷新' : ''}</span>
      </div>
      ${topics.length === 0 ? '<div class="empty">该周期暂无数据</div>' :
        topics.map((t, i) => `
          <div class="topic-row">
            <span class="topic-rank">${i + 1}</span>
            <div class="topic-title">
              ${t.title}
              <small>${t.sub}</small>
              <span class="topic-tags">${t.tags.map(tg => `<span>${tg}</span>`).join('')}</span>
            </div>
            <span class="topic-views">${t.views}</span>
            <span class="topic-delta">${t.delta}</span>
          </div>
        `).join('')
      }
    `;
  }
  renderPlatform();

  function renderEmerging() {
    const ul = document.getElementById('emergingList');
    if (!ul) return;
    ul.innerHTML = D.emerging.map(e => `
      <li>
        <b>${e.title}</b>
        <small>${e.sub}</small>
        <span class="pred">⚡ ${e.pred}</span>
      </li>
    `).join('');
  }
  renderEmerging();

  // 平台 Tab
  const tabs = document.getElementById('platformTabs');
  if (tabs) {
    tabs.addEventListener('click', e => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      tabs.querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
      btn.classList.add('chip--active');
      currentPlatform = btn.dataset.p;
      renderPlatform();
    });
  }
  // 时间周期 Tab
  const rangeTabs = document.getElementById('rangeTabs');
  if (rangeTabs) {
    rangeTabs.addEventListener('click', e => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      rangeTabs.querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
      btn.classList.add('chip--active');
      currentRange = btn.dataset.r;
      renderPlatform();
    });
  }

  // ---------- 评估面板 ----------
  function renderScoring(id) {
    const target = D.scoringTargets.find(t => t.id === id) || D.scoringTargets[0];

    const ring = document.getElementById('scoreRing');
    document.getElementById('scoreNum').textContent = target.score;
    if (ring) {
      ring.style.background = `conic-gradient(var(--coral) 0% ${target.score}%, #F0F0F0 ${target.score}% 100%)`;
    }
    document.getElementById('scoreVerdict').textContent = target.verdict;

    const dimList = document.getElementById('dimList');
    dimList.innerHTML = target.dims.map(d => `
      <li>
        <span class="lbl">${d.lbl}</span>
        <span class="bar"><i style="width:${d.v}%"></i></span>
        <span class="v">${d.v}</span>
      </li>
    `).join('');

    const riskGrid = document.getElementById('riskGrid');
    riskGrid.innerHTML = `
      <div class="item opp"><b>✓ 机会</b>${target.opp.map(o => `<div>· ${o}</div>`).join('')}</div>
      <div class="item risk"><b>! 风险</b>${target.risk.map(r => `<div>· ${r}</div>`).join('')}</div>
    `;

    const playList = document.getElementById('playList');
    playList.innerHTML = target.plays.map((p, i) => `
      <li><span class="ico">${i + 1}</span><div><b>${p.t}</b>${p.d}</div></li>
    `).join('');
  }

  const picker = document.getElementById('scoringPicker');
  if (picker) {
    picker.innerHTML = D.scoringTargets.map(t =>
      `<option value="${t.id}">${t.name}（评分 ${t.score}）</option>`
    ).join('');
    picker.addEventListener('change', e => renderScoring(e.target.value));
    renderScoring(D.scoringTargets[0].id);
  }

  // ---------- 平滑滚动 ----------
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const el = document.querySelector(id);
        if (el) {
          e.preventDefault();
          window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
        }
      }
    });
  });

  // ---------- 入场动画 ----------
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.style.opacity = 1;
        en.target.style.transform = 'translateY(0)';
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.section, .hero__card').forEach(el => {
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    el.style.opacity = 0;
    el.style.transform = 'translateY(16px)';
    io.observe(el);
  });
})();
