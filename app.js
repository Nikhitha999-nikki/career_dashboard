(() => {
  const { profile, recommendedRoles, jobs, outreachMessages } = DASHBOARD_DATA;

  // Persistent state (bookmarks & application status)
  const STORAGE_SAVED = 'nm_career_saved_v1';
  const STORAGE_STATUS = 'nm_career_status_v1';
  const savedSet = new Set(JSON.parse(localStorage.getItem(STORAGE_SAVED) || '[]'));
  const statusMap = JSON.parse(localStorage.getItem(STORAGE_STATUS) || '{}');

  const persistState = () => {
    localStorage.setItem(STORAGE_SAVED, JSON.stringify([...savedSet]));
    localStorage.setItem(STORAGE_STATUS, JSON.stringify(statusMap));
    updateTrackedCounter();
  };

  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const categoryBadgeClass = (cat) => {
    if (cat === 'Apply First') return 'badge-apply';
    if (cat === 'Good Match') return 'badge-good';
    return 'badge-stretch';
  };

  const fitClass = (score) => {
    if (score >= 85) return 'fit-high';
    if (score >= 72) return 'fit-mid';
    return 'fit-low';
  };

  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2400);
  };

  const updateTrackedCounter = () => {
    const tracked = new Set([
      ...savedSet,
      ...Object.entries(statusMap)
        .filter(([, v]) => v && v !== 'Not Started')
        .map(([k]) => k)
    ]);
    document.getElementById('headerAppliedCount').textContent = tracked.size;
  };

  // ==================== TAB NAVIGATION ====================
  const switchTab = (tabName) => {
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${tabName}`);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll('[data-goto-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.gotoTab));
  });

  // ==================== RENDER OVERVIEW ====================
  const renderOverview = () => {
    document.getElementById('heroSummary').textContent = profile.summary;
    document.getElementById('heroTags').innerHTML = profile.tags
      .map((t) => `<span class="hero-tag">${escapeHtml(t)}</span>`)
      .join('');

    const applyFirstCount = jobs.filter((j) => j.category === 'Apply First').length;
    const goodMatchCount = jobs.filter((j) => j.category === 'Good Match').length;
    const stretchCount = jobs.filter((j) => j.category === 'Stretch Role').length;
    const top10 = jobs.filter((j) => j.priorityRank).sort((a, b) => a.priorityRank - b.priorityRank);
    const avgTop10 = Math.round(top10.reduce((s, j) => s + j.fitScore, 0) / top10.length);

    document.getElementById('kpiTotal').textContent = jobs.length;
    document.getElementById('tabJobsBadge').textContent = jobs.length;
    document.getElementById('kpiApplyFirst').textContent = applyFirstCount;
    document.getElementById('kpiGoodMatch').textContent = goodMatchCount;
    document.getElementById('kpiStretch').textContent = stretchCount;
    document.getElementById('kpiAvgTop10').innerHTML = `${avgTop10}<span class="kpi-unit">/100</span>`;

    // Top 5 recommended roles
    document.getElementById('recommendedRolesGrid').innerHTML = recommendedRoles
      .map(
        (r) => `
      <div class="role-card" data-filter-role="${escapeHtml(r.roleType)}" title="Click to filter jobs for this role type">
        <div class="role-rank">
          <span>Target #${r.rank}</span>
          <span>Filter →</span>
        </div>
        <h4 class="role-name">${escapeHtml(r.title)}</h4>
        <p class="role-desc">${escapeHtml(r.desc)}</p>
        <div class="role-fit">
          <span>Match Potential</span>
          <strong>${escapeHtml(r.fit)}</strong>
        </div>
      </div>`
      )
      .join('');

    document.querySelectorAll('.role-card').forEach((card) => {
      card.addEventListener('click', () => {
        document.getElementById('filterRole').value = card.dataset.filterRole;
        switchTab('jobs');
        renderJobs();
      });
    });

    // Location bar chart
    const locCounts = {};
    jobs.forEach((j) => {
      locCounts[j.location] = (locCounts[j.location] || 0) + 1;
    });
    const locEntries = Object.entries(locCounts).sort((a, b) => b[1] - a[1]);
    const maxLoc = Math.max(...locEntries.map((x) => x[1]));
    document.getElementById('locationChart').innerHTML = locEntries
      .map(
        ([loc, cnt]) => `
      <div class="bar-row">
        <span class="bar-label">${escapeHtml(loc)}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${(cnt / maxLoc) * 100}%"></div></div>
        <span class="bar-count">${cnt}</span>
      </div>`
      )
      .join('');

    // Category bar chart
    const catData = [
      { label: 'Apply First', count: applyFirstCount, cls: 'emerald' },
      { label: 'Good Match', count: goodMatchCount, cls: '' },
      { label: 'Stretch Role', count: stretchCount, cls: 'amber' }
    ];
    document.getElementById('categoryChart').innerHTML = catData
      .map(
        (c) => `
      <div class="bar-row">
        <span class="bar-label">${c.label}</span>
        <div class="bar-track"><div class="bar-fill ${c.cls}" style="width:${(c.count / jobs.length) * 100}%"></div></div>
        <span class="bar-count">${c.count}</span>
      </div>`
      )
      .join('');

    // Overview Top 10 table
    document.getElementById('overviewTop10Body').innerHTML = top10
      .map(
        (j) => `
      <tr data-open-job="${j.id}">
        <td><span class="rank-badge">#${j.priorityRank}</span></td>
        <td>
          <div class="table-role">${escapeHtml(j.title)}</div>
          <div class="table-company">${escapeHtml(j.company)} · Posted ${escapeHtml(j.posted)}</div>
        </td>
        <td>${escapeHtml(j.location)}</td>
        <td>${escapeHtml(j.experience)}</td>
        <td><span class="badge ${categoryBadgeClass(j.category)}">${escapeHtml(j.category)}</span></td>
        <td><span class="fit-pill ${fitClass(j.fitScore)}">${j.fitScore}/100</span></td>
        <td>
          <a href="${escapeHtml(j.applyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" onclick="event.stopPropagation()">Apply ↗</a>
        </td>
      </tr>`
      )
      .join('');

    document.querySelectorAll('#overviewTop10Body tr').forEach((tr) => {
      tr.addEventListener('click', () => openDrawer(tr.dataset.openJob));
    });
  };

  // ==================== POPULATE FILTERS ====================
  const populateSelect = (id, values, defaultLabel) => {
    const sel = document.getElementById(id);
    sel.innerHTML =
      `<option value="all">${defaultLabel}</option>` +
      values.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join('');
  };

  const initFilters = () => {
    const companies = [...new Set(jobs.map((j) => j.company))].sort();
    const locations = [...new Set(jobs.map((j) => j.location))].sort();
    const experiences = ['Internship', 'Fresher / 0–1 yr', '0–2 yrs', '1–3 yrs', '2+ yrs'];
    const roles = [...new Set(jobs.map((j) => j.roleType))].sort();

    populateSelect('filterCompany', companies, 'All Companies');
    populateSelect('filterLocation', locations, 'All Locations');
    populateSelect('filterExperience', experiences, 'All Experience');
    populateSelect('filterRole', roles, 'All Role Types');

    [
      'searchInput',
      'filterCategory',
      'filterCompany',
      'filterLocation',
      'filterExperience',
      'filterRole',
      'sortBy',
      'savedOnlyToggle'
    ].forEach((id) => {
      const el = document.getElementById(id);
      el.addEventListener(id === 'searchInput' ? 'input' : 'change', renderJobs);
    });

    const resetAll = () => {
      document.getElementById('searchInput').value = '';
      document.getElementById('filterCategory').value = 'all';
      document.getElementById('filterCompany').value = 'all';
      document.getElementById('filterLocation').value = 'all';
      document.getElementById('filterExperience').value = 'all';
      document.getElementById('filterRole').value = 'all';
      document.getElementById('sortBy').value = 'fit-desc';
      document.getElementById('savedOnlyToggle').checked = false;
      renderJobs();
    };
    document.getElementById('resetFiltersBtn').addEventListener('click', resetAll);
    document.getElementById('emptyResetBtn').addEventListener('click', resetAll);
  };

  const getFilteredJobs = () => {
    const q = document.getElementById('searchInput').value.trim().toLowerCase();
    const cat = document.getElementById('filterCategory').value;
    const comp = document.getElementById('filterCompany').value;
    const loc = document.getElementById('filterLocation').value;
    const exp = document.getElementById('filterExperience').value;
    const role = document.getElementById('filterRole').value;
    const savedOnly = document.getElementById('savedOnlyToggle').checked;
    const sortBy = document.getElementById('sortBy').value;

    let list = jobs.filter((j) => {
      if (cat !== 'all' && j.category !== cat) return false;
      if (comp !== 'all' && j.company !== comp) return false;
      if (loc !== 'all' && j.location !== loc) return false;
      if (exp !== 'all' && j.expBucket !== exp) return false;
      if (role !== 'all' && j.roleType !== role) return false;
      if (savedOnly) {
        const st = statusMap[j.id];
        if (!savedSet.has(j.id) && (!st || st === 'Not Started')) return false;
      }
      if (q) {
        const blob = `${j.title} ${j.company} ${j.location} ${j.experience} ${j.roleType} ${j.summary} ${j.whyMatch} ${j.missingSkills} ${j.source}`.toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'fit-desc') {
      list.sort((a, b) => b.fitScore - a.fitScore || (a.priorityRank || 99) - (b.priorityRank || 99));
    } else if (sortBy === 'priority') {
      list.sort((a, b) => (a.priorityRank || 99) - (b.priorityRank || 99) || b.fitScore - a.fitScore);
    } else if (sortBy === 'recent') {
      list.sort((a, b) => (b.posted || '').localeCompare(a.posted || ''));
    } else if (sortBy === 'company') {
      list.sort((a, b) => a.company.localeCompare(b.company) || b.fitScore - a.fitScore);
    }

    return list;
  };

  // ==================== RENDER ALL JOBS ====================
  const renderJobs = () => {
    const list = getFilteredJobs();
    document.getElementById('jobsVisibleCount').textContent = list.length;

    const grid = document.getElementById('jobsGrid');
    const empty = document.getElementById('jobsEmptyState');
    if (list.length === 0) {
      grid.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }
    empty.classList.add('hidden');

    grid.innerHTML = list
      .map((j) => {
        const isSaved = savedSet.has(j.id);
        const curStatus = statusMap[j.id] || 'Not Started';
        return `
      <article class="job-card" data-job-id="${j.id}">
        <div class="job-card-top">
          <div class="job-badges">
            ${j.priorityRank ? `<span class="badge badge-rank">Top #${j.priorityRank}</span>` : ''}
            <span class="badge ${categoryBadgeClass(j.category)}">${escapeHtml(j.category)}</span>
          </div>
          <span class="fit-pill ${fitClass(j.fitScore)}">${j.fitScore}/100</span>
        </div>

        <div>
          <h3 class="job-title" data-open-job="${j.id}">${escapeHtml(j.title)}</h3>
          <p class="job-company">${escapeHtml(j.company)} · ${escapeHtml(j.source)}</p>
        </div>

        <div class="job-meta">
          <span>📍 ${escapeHtml(j.location)} (${escapeHtml(j.workMode)})</span>
          <span>⏱ ${escapeHtml(j.experience)}</span>
          <span>🗓 ${escapeHtml(j.posted)}</span>
        </div>

        <p class="job-summary">${escapeHtml(j.summary)}</p>

        <div class="job-insights">
          <div class="insight-line insight-match"><strong>Why Match:</strong> ${escapeHtml(j.whyMatch)}</div>
          <div class="insight-line insight-gap"><strong>Missing / Gap:</strong> ${escapeHtml(j.missingSkills)}</div>
        </div>

        <div class="job-card-footer">
          <select class="status-select" data-status-job="${j.id}" aria-label="Application status">
            ${['Not Started', 'To Apply', 'Applied', 'Interviewing', 'Offer']
              .map((s) => `<option value="${s}" ${curStatus === s ? 'selected' : ''}>${s}</option>`)
              .join('')}
          </select>
          <div class="card-btns">
            <button class="icon-btn ${isSaved ? 'saved' : ''}" type="button" data-save-job="${j.id}" title="${isSaved ? 'Remove bookmark' : 'Save job'}" aria-label="Save job">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            </button>
            <button class="btn btn-secondary btn-sm" type="button" data-open-job="${j.id}">Details</button>
            <a class="btn btn-primary btn-sm" href="${escapeHtml(j.applyUrl)}" target="_blank" rel="noopener noreferrer">Direct Apply ↗</a>
          </div>
        </div>
      </article>`;
      })
      .join('');

    grid.querySelectorAll('[data-open-job]').forEach((el) => {
      el.addEventListener('click', () => openDrawer(el.dataset.openJob));
    });
    grid.querySelectorAll('[data-save-job]').forEach((btn) => {
      btn.addEventListener('click', () => toggleSave(btn.dataset.saveJob));
    });
    grid.querySelectorAll('[data-status-job]').forEach((sel) => {
      sel.addEventListener('change', () => {
        statusMap[sel.dataset.statusJob] = sel.value;
        persistState();
        showToast(`Status updated to "${sel.value}"`);
      });
    });
  };

  const toggleSave = (jobId) => {
    if (savedSet.has(jobId)) {
      savedSet.delete(jobId);
      showToast('Removed from saved jobs');
    } else {
      savedSet.add(jobId);
      showToast('Saved to your tracker');
    }
    persistState();
    renderJobs();
  };

  // ==================== RENDER TOP 10 & RESUME FIXES ====================
  const renderTop10 = () => {
    const top10 = jobs.filter((j) => j.priorityRank).sort((a, b) => a.priorityRank - b.priorityRank);
    document.getElementById('top10Container').innerHTML = top10
      .map(
        (j) => `
      <article class="top10-card">
        <div class="top10-header">
          <div class="top10-title-group">
            <div class="top10-num">${j.priorityRank}</div>
            <div>
              <h3 class="top10-title">${escapeHtml(j.title)}</h3>
              <p class="top10-sub">${escapeHtml(j.company)} · ${escapeHtml(j.location)} · ${escapeHtml(j.experience)} · Posted ${escapeHtml(j.posted)}</p>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="badge ${categoryBadgeClass(j.category)}">${escapeHtml(j.category)}</span>
            <span class="fit-pill ${fitClass(j.fitScore)}">${j.fitScore}/100</span>
            <a class="btn btn-primary btn-sm" href="${escapeHtml(j.applyUrl)}" target="_blank" rel="noopener noreferrer">Direct Apply ↗</a>
          </div>
        </div>
        <div class="top10-body">
          <div class="fix-box fix-match">
            <h4>Why You Match &amp; Gap</h4>
            <p style="margin:0 0 8px;font-size:12.5px;color:#065f46;">${escapeHtml(j.whyMatch)}</p>
            <p style="margin:0;font-size:12px;color:#92400e;"><strong>Watch-out:</strong> ${escapeHtml(j.missingSkills)}</p>
          </div>
          <div class="fix-box fix-keywords">
            <h4>Resume Keywords to Add</h4>
            <div class="kw-chips">
              ${j.resumeImprovements.keywords.map((k) => `<span class="kw-chip">${escapeHtml(k)}</span>`).join('')}
            </div>
          </div>
          <div class="fix-box fix-action">
            <h4>Specific Tailoring Actions</h4>
            <ul>
              ${j.resumeImprovements.emphasize.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </article>`
      )
      .join('');
  };

  // ==================== RENDER OUTREACH ====================
  const renderOutreach = () => {
    document.getElementById('outreachContainer').innerHTML = outreachMessages
      .map((m) => {
        const job = jobs.find((j) => j.id === m.jobId);
        return `
      <article class="outreach-card">
        <div class="outreach-head">
          <div>
            <h3>#${m.rank} · ${escapeHtml(m.company)} — ${escapeHtml(m.role)}</h3>
            <div class="outreach-target">Send to: <strong>${escapeHtml(m.targetPerson)}</strong></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" type="button" data-copy-msg="${m.rank}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              Copy Message
            </button>
            ${job ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(job.applyUrl)}" target="_blank" rel="noopener noreferrer">Direct Apply ↗</a>` : ''}
          </div>
        </div>
        <div class="message-box" id="msg-text-${m.rank}">${escapeHtml(m.message)}</div>
        <div class="outreach-foot">
          <span>💡 <strong>Tip:</strong> ${escapeHtml(m.tip)}</span>
          <span>${m.message.length} chars</span>
        </div>
      </article>`;
      })
      .join('');

    document.querySelectorAll('[data-copy-msg]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const item = outreachMessages.find((x) => String(x.rank) === btn.dataset.copyMsg);
        if (!item) return;
        try {
          await navigator.clipboard.writeText(item.message);
          showToast(`Copied ${item.company} LinkedIn message!`);
        } catch {
          const ta = document.createElement('textarea');
          ta.value = item.message;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          showToast(`Copied ${item.company} LinkedIn message!`);
        }
      });
    });
  };

  // ==================== RENDER PROFILE ANALYSIS ====================
  const renderProfile = () => {
    document.getElementById('educationList').innerHTML = profile.education
      .map(
        (e) => `
      <div class="item-block">
        <h4>${escapeHtml(e.title)}</h4>
        <div class="item-meta">${escapeHtml(e.org)} · ${escapeHtml(e.period)}</div>
        <p>${escapeHtml(e.note)}</p>
      </div>`
      )
      .join('');

    document.getElementById('seniorityBox').innerHTML = `
      <div class="item-block">
        <h4>${escapeHtml(profile.seniority.level)}</h4>
        <div class="item-meta">${escapeHtml(profile.seniority.graduation)}</div>
        <p>${escapeHtml(profile.seniority.readiness)}</p>
      </div>
      <div class="strategy-note" style="margin-top:14px;">
        <strong>Primary India Tech Hubs:</strong> ${escapeHtml(profile.seniority.bestCities)}
      </div>`;

    document.getElementById('skillsMatrix').innerHTML = profile.skillsMatrix
      .map(
        (g) => `
      <div class="skill-group">
        <h4>${escapeHtml(g.category)}</h4>
        <div class="chip-list">${g.items.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join('')}</div>
      </div>`
      )
      .join('');

    document.getElementById('experienceList').innerHTML = profile.experience
      .map(
        (ex) => `
      <div class="item-block">
        <h4>${escapeHtml(ex.title)}</h4>
        <div class="item-meta">${escapeHtml(ex.period)}</div>
        <ul>${ex.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
      </div>`
      )
      .join('');

    document.getElementById('projectsList').innerHTML = profile.projects
      .map(
        (p) => `
      <div class="item-block">
        <h4>${escapeHtml(p.title)}</h4>
        <div class="item-meta">${escapeHtml(p.period)}</div>
        <ul>${p.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
      </div>`
      )
      .join('');

    document.getElementById('strengthsList').innerHTML = profile.strengths
      .map((s) => `<li>${escapeHtml(s)}</li>`)
      .join('');

    document.getElementById('gapsList').innerHTML = profile.gaps
      .map((g) => `<li>${escapeHtml(g)}</li>`)
      .join('');
  };

  // ==================== SLIDE-OVER DRAWER ====================
  const drawer = document.getElementById('jobDrawer');
  const backdrop = document.getElementById('drawerBackdrop');

  const openDrawer = (jobId) => {
    const j = jobs.find((x) => x.id === jobId);
    if (!j) return;

    document.getElementById('drawerBadges').innerHTML = `
      ${j.priorityRank ? `<span class="badge badge-rank">Top Priority #${j.priorityRank}</span>` : ''}
      <span class="badge ${categoryBadgeClass(j.category)}">${escapeHtml(j.category)}</span>
      <span class="fit-pill ${fitClass(j.fitScore)}">${j.fitScore}/100</span>
    `;
    document.getElementById('drawerTitle').textContent = j.title;
    document.getElementById('drawerCompany').textContent = `${j.company} · ${j.location} (${j.workMode}) · ${j.experience}`;

    let fixesHtml = '';
    if (j.resumeImprovements) {
      fixesHtml = `
      <div class="drawer-section">
        <h4>Tailored Resume Improvements</h4>
        <div class="drawer-box fix">
          <div class="kw-chips" style="margin-bottom:10px;">
            ${j.resumeImprovements.keywords.map((k) => `<span class="kw-chip">${escapeHtml(k)}</span>`).join('')}
          </div>
          <ul style="margin:0;padding-left:16px;font-size:13px;color:#312e81;">
            ${j.resumeImprovements.emphasize.map((e) => `<li style="margin-bottom:4px;">${escapeHtml(e)}</li>`).join('')}
          </ul>
        </div>
      </div>`;
    }

    const outreach = outreachMessages.find((m) => m.jobId === j.id);
    const outreachHtml = outreach
      ? `
      <div class="drawer-section">
        <h4>LinkedIn Outreach Message</h4>
        <div class="message-box" style="margin:0;font-size:13px;">${escapeHtml(outreach.message)}</div>
      </div>`
      : '';

    document.getElementById('drawerBody').innerHTML = `
      <div class="drawer-section">
        <h4>Listing Details</h4>
        <p><strong>Source:</strong> ${escapeHtml(j.source)} &nbsp;·&nbsp; <strong>Posted:</strong> ${escapeHtml(j.posted)} &nbsp;·&nbsp; <strong>Role Track:</strong> ${escapeHtml(j.roleType)}</p>
      </div>
      <div class="drawer-section">
        <h4>Role Summary</h4>
        <p>${escapeHtml(j.summary)}</p>
      </div>
      <div class="drawer-section">
        <h4>Why You're a Match</h4>
        <div class="drawer-box match">${escapeHtml(j.whyMatch)}</div>
      </div>
      <div class="drawer-section">
        <h4>Missing Skills &amp; Watch-Outs</h4>
        <div class="drawer-box gap">${escapeHtml(j.missingSkills)}</div>
      </div>
      ${fixesHtml}
      ${outreachHtml}
    `;

    const isSaved = savedSet.has(j.id);
    document.getElementById('drawerFooter').innerHTML = `
      <button class="btn btn-secondary btn-sm" type="button" id="drawerSaveBtn">${isSaved ? '★ Saved' : '☆ Save Job'}</button>
      <a class="btn btn-primary" href="${escapeHtml(j.applyUrl)}" target="_blank" rel="noopener noreferrer">Direct Apply on Official Portal ↗</a>
    `;
    document.getElementById('drawerSaveBtn').addEventListener('click', () => {
      toggleSave(j.id);
      document.getElementById('drawerSaveBtn').textContent = savedSet.has(j.id) ? '★ Saved' : '☆ Save Job';
    });

    drawer.classList.remove('hidden');
    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.add('hidden');
    backdrop.classList.add('hidden');
    document.body.style.overflow = '';
  };

  document.getElementById('drawerCloseBtn').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  // ==================== CSV EXPORT ====================
  document.getElementById('exportCsvBtn').addEventListener('click', () => {
    const list = getFilteredJobs();
    const headers = [
      'Priority Rank',
      'Job Title',
      'Company',
      'Location',
      'Experience',
      'Category',
      'Fit Score',
      'Posted',
      'Source',
      'Status',
      'Direct Apply URL',
      'Why Match',
      'Missing Skills'
    ];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [
      headers.map(esc).join(','),
      ...list.map((j) =>
        [
          j.priorityRank || '',
          j.title,
          j.company,
          j.location,
          j.experience,
          j.category,
          `${j.fitScore}/100`,
          j.posted,
          j.source,
          statusMap[j.id] || 'Not Started',
          j.applyUrl,
          j.whyMatch,
          j.missingSkills
        ]
          .map(esc)
          .join(',')
      )
    ];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nikhitha-malapula-india-jobs-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${list.length} jobs to CSV`);
  });

  // ==================== BOOT ====================
  renderOverview();
  initFilters();
  renderJobs();
  renderTop10();
  renderOutreach();
  renderProfile();
  updateTrackedCounter();
})();
