/**
 * AquaGrid Jabalpur — Main Application Controller
 */

(function () {
  var DATA = window.AQUAGRID_DATA;
  var I18N = window.AQUAGRID_I18N;
  var MODELS = window.AQUAGRID_MODELS;
  var CHARTS = window.AQUAGRID_CHARTS;
  var MAP = window.AQUAGRID_MAP;
  var CHAT = window.AQUAGRID_CHAT;

  var STORAGE_KEY = 'aquagrid_jabalpur_demo_reports_v1';

  var defaultSectorPriority = {
    public: 1.6,
    residential: 1.4,
    commercial: 0.95,
    industrial: 0.8
  };

  function cloneSectors() {
    return DATA.sectorDemandBaseline.map(function (s) {
      return {
        id: s.id,
        nameEn: s.nameEn,
        nameHi: s.nameHi,
        demandMld: s.demandMld,
        priorityWeight: defaultSectorPriority[s.id] || 1.0
      };
    });
  }

  function cloneLocalities() {
    return DATA.localityAllocationInputs.map(function (l) {
      return {
        id: l.id,
        nameEn: l.nameEn,
        nameHi: l.nameHi,
        estDemandMld: l.estDemandMld,
        priorityWeight: l.priorityWeight,
        essentialNoteEn: l.essentialNoteEn,
        essentialNoteHi: l.essentialNoteHi
      };
    });
  }

  function loadDemoReports() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      // Ignore storage failures in restricted browser modes
    }
    return DATA.demoReportsSeed.slice();
  }

  function saveDemoReports(list) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      // Ignore storage failures
    }
  }

  var state = {
    lang: 'en',
    activeSection: 'home',
    chatHistory: [],
    chatContext: { activeSection: 'home' },
    fairSectors: cloneSectors(),
    fairLocalities: cloneLocalities(),
    householdAnnualKl: 197,
    demoReports: loadDemoReports()
  };

  function getDict() {
    return I18N[state.lang] || I18N.en;
  }

  function getByPath(obj, path) {
    var parts = path.split('.');
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, parts[i])) {
        cur = cur[parts[i]];
      } else {
        return null;
      }
    }
    return cur;
  }

  function formatTemplate(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (_, k) {
      return Object.prototype.hasOwnProperty.call(vars, k) ? vars[k] : '';
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function applyStaticTranslations() {
    var dict = getDict();
    document.documentElement.lang = state.lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = getByPath(dict, el.getAttribute('data-i18n'));
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = getByPath(dict, el.getAttribute('data-i18n-placeholder'));
      if (typeof val === 'string') {
        el.setAttribute('placeholder', val);
      }
    });

    document.getElementById('btn-lang-en').classList.toggle('active', state.lang === 'en');
    document.getElementById('btn-lang-hi').classList.toggle('active', state.lang === 'hi');
    updateChatContextPill();
  }

  function renderKpiCards(containerId, cards) {
    var dict = getDict();
    var container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = cards.map(function (c) {
      var label = state.lang === 'hi' ? c.labelHi : c.labelEn;
      var val = state.lang === 'hi' ? c.valueHi : c.value;
      var unit = state.lang === 'hi' ? c.unitHi : c.unitEn;
      var cov = state.lang === 'hi' ? c.coverageHi : c.coverageEn;
      var exp = state.lang === 'hi' ? c.explainHi : c.explainEn;
      var typeText = dict.dataType[c.dataType] || c.dataType;

      return (
        '<article class="kpi-card">' +
          '<div class="kpi-top">' +
            '<span class="kpi-label">' + escapeHtml(label) + '</span>' +
            '<span class="pill pill-' + c.dataType + '">' + escapeHtml(typeText) + '</span>' +
          '</div>' +
          '<div class="kpi-value">' + escapeHtml(val) + '</div>' +
          '<div class="small-text muted">' + escapeHtml(unit) + '</div>' +
          '<div class="kpi-explain">' + escapeHtml(exp) + '</div>' +
          '<div class="kpi-meta">' +
            '<strong>' + escapeHtml(dict.metaLabels.source) + ':</strong> ' + escapeHtml(c.source) + ' (' + escapeHtml(c.date) + ')<br/>' +
            '<strong>' + escapeHtml(dict.metaLabels.coverage) + ':</strong> ' + escapeHtml(cov) +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderHomeSections() {
    var dict = getDict();
    renderKpiCards('home-kpi-grid', DATA.homeKpis);

    var flowEl = document.getElementById('water-flow-steps');
    if (flowEl) {
      flowEl.innerHTML = dict.home.steps.map(function (s, idx) {
        return (
          '<div class="flow-step">' +
            '<span class="flow-step-num">' + (idx + 1) + '</span>' +
            '<h4>' + escapeHtml(s.title) + '</h4>' +
            '<p>' + escapeHtml(s.desc) + '</p>' +
          '</div>'
        );
      }).join('');
    }

    var legendEl = document.getElementById('data-type-legend');
    if (legendEl) {
      legendEl.innerHTML = dict.home.legendItems.map(function (item) {
        return (
          '<div class="legend-item">' +
            '<span class="pill pill-' + item.type + '">' + escapeHtml(dict.dataType[item.type]) + '</span>' +
            '<p>' + escapeHtml(item.desc) + '</p>' +
          '</div>'
        );
      }).join('');
    }
  }

  function renderExplainBox(containerId, explainObj) {
    var dict = getDict();
    var el = document.getElementById(containerId);
    if (!el || !explainObj) return;
    el.innerHTML =
      '<p><strong>' + escapeHtml(dict.metaLabels.whatShows) + '</strong> ' + escapeHtml(explainObj.shows) + '</p>' +
      '<p><strong>' + escapeHtml(dict.metaLabels.whatMeans) + '</strong> ' + escapeHtml(explainObj.means) + '</p>' +
      '<p><strong>' + escapeHtml(dict.metaLabels.whyMatters) + '</strong> ' + escapeHtml(explainObj.matters) + '</p>';
  }

  function renderStatsTables(dict) {
    var h = dict.stats.tableHeaders;

    var wtpEl = document.getElementById('table-wtp');
    if (wtpEl) {
      wtpEl.innerHTML =
        '<table class="data-table"><thead><tr>' +
        '<th>' + h.plant + '</th><th>' + h.installed + '</th><th>' + h.utilized + '</th><th>' + h.rawSource + '</th>' +
        '</tr></thead><tbody>' +
        DATA.wtpBreakdown.map(function (w) {
          return '<tr><td><strong>' + escapeHtml(state.lang === 'hi' ? w.nameHi : w.nameEn) + '</strong></td>' +
            '<td>' + w.installedMld + '</td><td>' + w.historicalUtilizedMld + '</td>' +
            '<td>' + escapeHtml(state.lang === 'hi' ? w.sourceHi : w.sourceEn) + '</td></tr>';
        }).join('') +
        '</tbody></table>';
    }

    var demEl = document.getElementById('table-demand');
    if (demEl) {
      var totalDem = DATA.sectorDemandBaseline.reduce(function (acc, s) { return acc + s.demandMld; }, 0);
      demEl.innerHTML =
        '<table class="data-table"><thead><tr>' +
        '<th>' + h.sector + '</th><th>' + h.demand + '</th><th>' + h.share + '</th>' +
        '</tr></thead><tbody>' +
        DATA.sectorDemandBaseline.map(function (s) {
          var pct = Math.round((s.demandMld / totalDem) * 100);
          return '<tr><td><strong>' + escapeHtml(state.lang === 'hi' ? s.nameHi : s.nameEn) + '</strong></td>' +
            '<td>' + s.demandMld + '</td><td>' + pct + '%</td></tr>';
        }).join('') +
        '</tbody></table>';
    }

    var gwEl = document.getElementById('table-gw');
    if (gwEl) {
      var gw = DATA.groundwaterMetrics;
      var gwRows = [
        { label: dict.stats.chartLabels.recharge, range: gw.rechargeRangeHaM, mid: gw.chartValuesHaM.recharge },
        { label: dict.stats.chartLabels.extractable, range: gw.extractableRangeHaM, mid: gw.chartValuesHaM.extractable },
        { label: dict.stats.chartLabels.extraction, range: gw.extractionRangeHaM, mid: gw.chartValuesHaM.extraction }
      ];
      gwEl.innerHTML =
        '<table class="data-table"><thead><tr>' +
        '<th>' + h.metric + '</th><th>' + h.range + '</th><th>' + h.midpoint + '</th>' +
        '</tr></thead><tbody>' +
        gwRows.map(function (r) {
          return '<tr><td><strong>' + escapeHtml(r.label) + '</strong></td><td>' + escapeHtml(r.range) + '</td><td>' + r.mid.toLocaleString() + '</td></tr>';
        }).join('') +
        '</tbody></table>';
    }

    var trendEl = document.getElementById('table-trend');
    if (trendEl) {
      trendEl.innerHTML =
        '<table class="data-table"><thead><tr>' +
        '<th>' + h.year + '</th><th>' + h.population + '</th><th>' + h.waterNeed + '</th>' +
        '</tr></thead><tbody>' +
        DATA.populationTrend.map(function (p) {
          return '<tr><td><strong>' + escapeHtml(state.lang === 'hi' ? p.yearHi : p.year) + '</strong></td>' +
            '<td>' + p.popLakhs + '</td><td>' + p.estGrossNeedMld + '</td></tr>';
        }).join('') +
        '</tbody></table>';
    }

    var rainEl = document.getElementById('table-rain');
    if (rainEl) {
      rainEl.innerHTML =
        '<table class="data-table"><thead><tr>' +
        '<th>' + h.month + '</th><th>' + h.rainfall + '</th>' +
        '</tr></thead><tbody>' +
        DATA.monthlyRainfallMm.map(function (m) {
          return '<tr><td><strong>' + escapeHtml(state.lang === 'hi' ? m.monthHi : m.monthEn) + '</strong></td>' +
            '<td>' + m.mm + '</td></tr>';
        }).join('') +
        '</tbody></table>';
    }
  }

  function renderStatisticsSection() {
    var dict = getDict();
    renderKpiCards('stats-cards-grid', DATA.statsCards);

    document.getElementById('chart1-meta').textContent = dict.stats.chart1Meta;
    document.getElementById('chart2-meta').textContent = dict.stats.chart2Meta;
    document.getElementById('chart3-meta').textContent = dict.stats.chart3Meta;
    document.getElementById('chart4-meta').textContent = dict.stats.chart4Meta;
    document.getElementById('chart5-meta').textContent = dict.stats.chart5Meta;

    renderExplainBox('chart1-explain', dict.stats.chart1Explain);
    renderExplainBox('chart2-explain', dict.stats.chart2Explain);
    renderExplainBox('chart3-explain', dict.stats.chart3Explain);
    renderExplainBox('chart4-explain', dict.stats.chart4Explain);
    renderExplainBox('chart5-explain', dict.stats.chart5Explain);

    renderStatsTables(dict);
    CHARTS.renderStatisticsCharts(state.lang, dict, DATA);
  }

  function renderRiskSection() {
    var dict = getDict();

    var criteriaEl = document.getElementById('risk-criteria-grid');
    if (criteriaEl) {
      criteriaEl.innerHTML = DATA.riskWeights.map(function (w) {
        return (
          '<div class="criteria-item">' +
            '<strong>' + Math.round(w.weight * 100) + '%</strong><br/>' +
            '<span>' + escapeHtml(state.lang === 'hi' ? w.labelHi : w.labelEn) + '</span>' +
          '</div>'
        );
      }).join('');
    }

    var tbody = document.getElementById('risk-table-body');
    if (tbody) {
      var rows = DATA.localityZones.map(function (z) {
        var r = MODELS.computeRiskScore(z, DATA.riskWeights);
        return { zone: z, risk: r };
      }).sort(function (a, b) {
        return b.risk.score - a.risk.score;
      });

      tbody.innerHTML = rows.map(function (entry) {
        var z = entry.zone;
        var r = entry.risk;
        return (
          '<tr>' +
            '<td><strong>' + escapeHtml(state.lang === 'hi' ? z.nameHi : z.nameEn) + '</strong></td>' +
            '<td>' + escapeHtml(dict.map.zoneTypes[z.zoneType]) + '</td>' +
            '<td><strong>' + r.score + '/100</strong></td>' +
            '<td><span class="pill risk-badge-' + r.level + '">' + escapeHtml(dict.risk.levels[r.level]) + '</span></td>' +
            '<td>' + escapeHtml(state.lang === 'hi' ? z.reasonHi : z.reasonEn) + '</td>' +
            '<td><strong>' + z.coveragePct + '%</strong> — ' + escapeHtml(state.lang === 'hi' ? z.uncertaintyHi : z.uncertaintyEn) + '</td>' +
          '</tr>'
        );
      }).join('');
    }
  }

  function renderPredictionsSection() {
    var dict = getDict();
    var supplyVarPct = Number(document.getElementById('slider-supply-var').value);
    var popGrowthPct = Number(document.getElementById('slider-pop-growth').value);
    var nrwPct = Number(document.getElementById('slider-nrw').value);
    var seasonMult = Number(document.getElementById('slider-summer').value);

    document.getElementById('val-supply-var').textContent = (supplyVarPct > 0 ? '+' : '') + supplyVarPct + '%';
    document.getElementById('val-pop-growth').textContent = '+' + popGrowthPct + '%';
    document.getElementById('val-nrw').textContent = nrwPct + '%';
    document.getElementById('val-summer').textContent = seasonMult.toFixed(2) + '×';

    var params = {
      supplyVarPct: supplyVarPct,
      popGrowthPct: popGrowthPct,
      nrwPct: nrwPct,
      seasonMult: seasonMult
    };
    var res = MODELS.computePrediction(params);

    var isDeficit = res.balanceMld < 0;
    var gapAbs = Math.abs(res.balanceMld).toFixed(1);

    var statusPill = document.getElementById('pred-status-pill');
    statusPill.className = 'pill ' + (isDeficit ? 'risk-badge-high' : 'risk-badge-low');
    statusPill.textContent = isDeficit ? dict.pred.deficitLabel : dict.pred.surplusLabel;

    document.getElementById('pred-kpi-row').innerHTML =
      '<div class="mini-kpi"><span>' + escapeHtml(dict.pred.kpiGross) + '</span><strong>' + res.producedMld + ' MLD</strong></div>' +
      '<div class="mini-kpi"><span>' + escapeHtml(dict.pred.kpiNet) + '</span><strong>' + res.netDeliveredMld + ' MLD</strong></div>' +
      '<div class="mini-kpi"><span>' + escapeHtml(dict.pred.kpiDemand) + '</span><strong>' + res.demandMld + ' MLD</strong></div>' +
      '<div class="mini-kpi"><span>' + escapeHtml(dict.pred.kpiBalance) + '</span><strong style="color:' + (isDeficit ? '#dc2626' : '#16a34a') + ';">' + (res.balanceMld > 0 ? '+' : '') + res.balanceMld + ' MLD</strong></div>';

    CHARTS.renderPredictionChart(dict, res);

    renderExplainBox('pred-explain', {
      shows: formatTemplate(dict.pred.explainTemplate.shows, {
        prod: res.producedMld,
        nrw: nrwPct,
        net: res.netDeliveredMld,
        dem: res.demandMld
      }),
      means: formatTemplate(
        isDeficit ? dict.pred.explainTemplate.meansDeficit : dict.pred.explainTemplate.meansSurplus,
        { gap: gapAbs }
      ),
      matters: dict.pred.explainTemplate.matters
    });

    document.getElementById('pred-assumptions-list').innerHTML = dict.pred.assumptions
      .map(function (a) { return '<li>' + escapeHtml(a) + '</li>'; })
      .join('');

    // Simulated Locality Shortage Watch
    var alertsEl = document.getElementById('pred-alerts-grid');
    if (alertsEl) {
      var alerts = MODELS.computeLocalityAlerts(res, params, DATA.localityZones, DATA.riskWeights);
      alertsEl.innerHTML = alerts.map(function (a) {
        var name = state.lang === 'hi' ? a.nameHi : a.nameEn;
        var msg = dict.pred.alertMessages[a.severity];
        return (
          '<article class="alert-tile">' +
            '<div class="alert-tile-head">' +
              '<strong>' + escapeHtml(name) + '</strong>' +
              '<span class="pill risk-badge-' + a.severity + '">' + escapeHtml(dict.risk.levels[a.severity]) + '</span>' +
            '</div>' +
            '<div class="small-text muted">' +
              escapeHtml(dict.pred.alertScoreLabel) + ': <strong>' + a.scenarioScore + '/100</strong> (' +
              escapeHtml(dict.pred.alertBaseLabel) + ': ' + a.baseScore + ')' +
            '</div>' +
            '<p class="small-text" style="margin:6px 0 0 0;">' + escapeHtml(msg) + '</p>' +
          '</article>'
        );
      }).join('');
    }
  }

  function renderFairShareSection() {
    var dict = getDict();
    var availableMld = Number(document.getElementById('slider-fair-supply').value);
    var checkedScope = document.querySelector('input[name="fair-scope"]:checked');
    var scope = checkedScope ? checkedScope.value : 'sector';
    var checkedMode = document.querySelector('input[name="fair-mode"]:checked');
    var mode = checkedMode ? checkedMode.value : 'equal';
    var tankerCapKl = Number(document.getElementById('select-tanker-cap').value) || 10;

    document.getElementById('val-fair-supply').textContent = availableMld + ' MLD';

    var tankerGroup = document.getElementById('tanker-cap-group');
    if (tankerGroup) {
      tankerGroup.classList.toggle('hidden', scope !== 'locality');
    }

    var res;
    if (scope === 'locality') {
      res = MODELS.computeLocalityFairShare(availableMld, tankerCapKl, mode, state.fairLocalities);
    } else {
      res = MODELS.computeFairShare(availableMld, mode, state.fairSectors);
    }

    document.getElementById('fair-invariant-badge').textContent = formatTemplate(
      dict.fair.invariantText,
      { alloc: res.totalAllocated, avail: res.availableMld }
    );

    var headingEl = document.getElementById('fair-result-heading');
    if (headingEl) {
      headingEl.textContent = scope === 'locality' ? dict.fair.localityResultTitle : dict.fair.resultTitle;
    }

    var tankerSummaryEl = document.getElementById('fair-tanker-summary');
    if (tankerSummaryEl) {
      if (scope === 'locality') {
        tankerSummaryEl.classList.remove('hidden');
        tankerSummaryEl.textContent = formatTemplate(dict.fair.tankerSummary, {
          shortage: res.totalShortage,
          trips: res.totalTankerTrips,
          cap: tankerCapKl
        });
      } else {
        tankerSummaryEl.classList.add('hidden');
      }
    }

    CHARTS.renderFairShareChart(state.lang, dict, res);

    var tableHtml =
      '<table class="data-table">' +
        '<thead><tr>' +
          '<th>' + escapeHtml(dict.fair.colSector) + '</th>' +
          '<th>' + escapeHtml(dict.fair.colDemand) + '</th>' +
          '<th>' + escapeHtml(dict.fair.colPriority) + '</th>' +
          '<th>' + escapeHtml(dict.fair.colAllocated) + '</th>' +
          (scope === 'locality'
            ? '<th>' + escapeHtml(dict.fair.colShortage) + '</th><th>' + escapeHtml(dict.fair.colTankers) + '</th>'
            : '') +
          '<th>' + escapeHtml(dict.fair.colMet) + '</th>' +
        '</tr></thead><tbody>' +
        res.rows.map(function (r) {
          return (
            '<tr>' +
              '<td><strong>' + escapeHtml(state.lang === 'hi' ? r.nameHi : r.nameEn) + '</strong>' +
              (r.essentialNoteEn ? '<br/><small class="muted">' + escapeHtml(state.lang === 'hi' ? r.essentialNoteHi : r.essentialNoteEn) + '</small>' : '') +
              '</td>' +
              '<td><input type="number" class="inline-num-input" data-fair-demand="' + escapeHtml(r.id) + '" min="1" max="300" step="1" value="' + r.demandMld + '" /></td>' +
              '<td><input type="number" class="inline-num-input" data-fair-priority="' + escapeHtml(r.id) + '" min="0.2" max="3.0" step="0.05" value="' + r.priorityWeight + '" /></td>' +
              '<td><strong>' + r.allocatedMld + '</strong></td>' +
              (scope === 'locality'
                ? '<td>' + r.shortageMld + '</td><td>' + r.reliefTankers + ' (' + tankerCapKl + ' KL)</td>'
                : '') +
              '<td>' + r.metPct + '%</td>' +
            '</tr>'
          );
        }).join('') +
        '</tbody></table>';
    document.getElementById('fair-table-wrap').innerHTML = tableHtml;

    var modeLabel = mode === 'equal'
      ? dict.fair.modeEqual
      : (mode === 'demand' ? dict.fair.modeDemand : dict.fair.modePriority);
    var meansText = mode === 'equal'
      ? dict.fair.explain.meansEqual
      : (mode === 'demand' ? dict.fair.explain.meansDemand : dict.fair.explain.meansPriority);

    renderExplainBox('fair-explain', {
      shows: formatTemplate(dict.fair.explain.shows, {
        avail: availableMld,
        mode: modeLabel,
        totalDem: res.totalDemand
      }),
      means: meansText,
      matters: dict.fair.explain.matters
    });
  }

  function renderConservationSection() {
    var dict = getDict();

    var hhInputs = {
      members: Number(document.getElementById('hh-members').value) || 4,
      bathingPerPersonL: Number(document.getElementById('hh-bathing').value) || 0,
      toiletPerPersonL: Number(document.getElementById('hh-toilet').value) || 0,
      laundryDailyL: Number(document.getElementById('hh-laundry').value) || 0,
      kitchenDailyL: Number(document.getElementById('hh-kitchen').value) || 0,
      cleaningGardenL: Number(document.getElementById('hh-cleaning').value) || 0,
      estimatedLeakWasteL: Number(document.getElementById('hh-waste').value) || 0
    };

    var hh = MODELS.computeHouseholdUsage(hhInputs);
    state.householdAnnualKl = hh.annualKl;

    document.getElementById('hh-kpi-row').innerHTML =
      '<div class="mini-kpi"><span>' + escapeHtml(dict.cons.kpiDaily) + '</span><strong>' + hh.dailyTotalL + ' L</strong></div>' +
      '<div class="mini-kpi"><span>' + escapeHtml(dict.cons.kpiMonthly) + '</span><strong>' + hh.monthlyKl + ' KL</strong></div>' +
      '<div class="mini-kpi"><span>' + escapeHtml(dict.cons.kpiLpcd) + '</span><strong style="color:' + (hh.lpcd > hh.cpheeoNorm ? '#d97706' : '#16a34a') + ';">' + hh.lpcd + ' LPCD</strong></div>' +
      '<div class="mini-kpi"><span>' + escapeHtml(dict.cons.kpiSavings) + '</span><strong>~' + hh.potentialDailySavingsL + ' L/day</strong></div>';

    CHARTS.renderHouseholdChart(dict, hh);

    var fbText = hh.lpcd > hh.cpheeoNorm
      ? formatTemplate(dict.cons.feedbackNormAbove, {
          lpcd: hh.lpcd,
          pct: hh.diffFromNormPct,
          saveDay: hh.potentialDailySavingsL,
          saveMonth: hh.potentialMonthlySavingsL.toLocaleString()
        })
      : formatTemplate(dict.cons.feedbackNormWithin, {
          lpcd: hh.lpcd,
          saveDay: hh.potentialDailySavingsL,
          saveMonth: hh.potentialMonthlySavingsL.toLocaleString()
        });
    document.getElementById('hh-feedback').innerHTML = '<p>' + escapeHtml(fbText) + '</p>';

    var compareEl = document.getElementById('hh-compare-box');
    if (compareEl) {
      compareEl.innerHTML =
        '<h4>' + escapeHtml(dict.cons.compareTitle) + '</h4>' +
        '<p>' + escapeHtml(formatTemplate(dict.cons.compareDesc, {
          hhDaily: hh.dailyTotalL.toLocaleString(),
          hhMonthly: hh.monthlyKl,
          normDaily: '540',
          normMonthly: '16.2'
        })) + '</p>';
    }

    // Rainwater Harvesting Planner
    var rwhInputs = {
      roofSqm: Number(document.getElementById('rwh-area').value) || 100,
      annualRainfallMm: Number(document.getElementById('rwh-rain').value) || 1331.1,
      efficiency: Number(document.getElementById('rwh-efficiency').value) || 0.8
    };
    var rwh = MODELS.computeRainwaterHarvesting(rwhInputs, DATA.monthlyRainfallMm, state.householdAnnualKl);

    document.getElementById('rwh-kpi-row').innerHTML =
      '<div class="mini-kpi"><span>' + escapeHtml(dict.cons.rwhKpiAnnualL) + '</span><strong>' + rwh.annualLitres.toLocaleString() + ' L</strong></div>' +
      '<div class="mini-kpi"><span>' + escapeHtml(dict.cons.rwhKpiAnnualKl) + '</span><strong>' + rwh.annualKl + ' KL</strong></div>' +
      '<div class="mini-kpi"><span>' + escapeHtml(dict.cons.rwhKpiCoverage) + '</span><strong>~' + rwh.coveragePct + '%</strong></div>';

    CHARTS.renderRwhChart(state.lang, dict, rwh);

    document.getElementById('rwh-feedback').innerHTML =
      '<p>' + escapeHtml(formatTemplate(dict.cons.rwhFeedbackText, {
        area: rwh.roofSqm,
        eff: Math.round(rwh.efficiency * 100),
        rain: rwh.annualMm,
        litres: rwh.annualLitres.toLocaleString(),
        kl: rwh.annualKl,
        cov: rwh.coveragePct
      })) + '</p>';

    // Conservation Recommendations
    var recGrid = document.getElementById('cons-rec-grid');
    if (recGrid) {
      recGrid.innerHTML = dict.cons.recCards.map(function (c) {
        return (
          '<article class="card help-card" style="margin-bottom:0;">' +
            '<h4 style="margin:0 0 6px 0;">' + escapeHtml(c.title) + '</h4>' +
            '<ul>' + c.items.map(function (it) { return '<li>' + escapeHtml(it) + '</li>'; }).join('') + '</ul>' +
          '</article>'
        );
      }).join('');
    }
  }

  function getCategoryLabel(cat, dict) {
    var map = {
      leakage: dict.help.catLeakage,
      disruption: dict.help.catDisruption,
      low_pressure: dict.help.catPressure,
      wastage: dict.help.catWastage,
      quality: dict.help.catQuality,
      damage: dict.help.catDamage
    };
    return map[cat] || cat;
  }

  function getZoneDisplayName(locVal) {
    for (var i = 0; i < DATA.localityZones.length; i++) {
      var z = DATA.localityZones[i];
      if (z.id === locVal || z.nameEn === locVal) {
        return state.lang === 'hi' ? z.nameHi : z.nameEn;
      }
    }
    return locVal;
  }

  function renderHelpSection() {
    var dict = getDict();
    var grid = document.getElementById('help-cards-grid');
    if (grid) {
      grid.innerHTML = dict.help.cards.map(function (c) {
        return (
          '<article class="card help-card">' +
            '<h3 style="margin-top:0;">' + escapeHtml(c.title) + '</h3>' +
            '<ul>' + c.items.map(function (item) { return '<li>' + escapeHtml(item) + '</li>'; }).join('') + '</ul>' +
          '</article>'
        );
      }).join('');
    }

    var locSelect = document.getElementById('rep-locality');
    if (locSelect) {
      var prev = locSelect.value;
      locSelect.innerHTML = DATA.localityZones.map(function (z) {
        return '<option value="' + escapeHtml(z.id) + '">' + escapeHtml(state.lang === 'hi' ? z.nameHi : z.nameEn) + '</option>';
      }).join('');
      if (prev) locSelect.value = prev;
    }

    renderDemoReportsDashboard();
  }

  function renderDemoReportsDashboard() {
    var dict = getDict();
    var reports = state.demoReports;
    var highCount = reports.filter(function (r) { return r.priority === 'High'; }).length;

    var counts = {};
    reports.forEach(function (r) { counts[r.category] = (counts[r.category] || 0) + 1; });
    var topCatKey = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; })[0] || 'leakage';

    var kpiEl = document.getElementById('demo-dash-kpis');
    if (kpiEl) {
      kpiEl.innerHTML =
        '<div class="mini-kpi"><span>' + escapeHtml(dict.help.kpiTotal) + '</span><strong>' + reports.length + '</strong></div>' +
        '<div class="mini-kpi"><span>' + escapeHtml(dict.help.kpiHigh) + '</span><strong>' + highCount + '</strong></div>' +
        '<div class="mini-kpi"><span>' + escapeHtml(dict.help.kpiTopCat) + '</span><strong style="font-size:0.92rem;">' + escapeHtml(getCategoryLabel(topCatKey, dict)) + '</strong></div>';
    }

    var tbody = document.getElementById('demo-reports-tbody');
    if (tbody) {
      tbody.innerHTML = reports.map(function (r) {
        var prioClass = r.priority === 'High' ? 'risk-badge-high' : (r.priority === 'Medium' ? 'risk-badge-medium' : 'risk-badge-low');
        var prioText = dict.help.priorities[r.priority] || r.priority;
        return (
          '<tr>' +
            '<td><strong>' + escapeHtml(r.id) + '</strong></td>' +
            '<td>' + escapeHtml(getCategoryLabel(r.category, dict)) +
              '<br/><small class="muted">' + escapeHtml(r.description) + '</small>' +
              (r.landmark ? '<br/><small class="muted">📍 ' + escapeHtml(r.landmark) + '</small>' : '') +
            '</td>' +
            '<td>' + escapeHtml(getZoneDisplayName(r.locality)) + '</td>' +
            '<td><span class="pill ' + prioClass + '">' + escapeHtml(prioText) + '</span></td>' +
            '<td><span class="pill pill-simulated">' + escapeHtml(dict.help.statusDemo) + '</span></td>' +
          '</tr>'
        );
      }).join('');
    }
  }

  function renderAboutSection() {
    var dict = getDict();
    var cardsEl = document.getElementById('about-cards-grid');
    if (cardsEl) {
      cardsEl.innerHTML = dict.about.cards.map(function (c) {
        return (
          '<article class="card help-card">' +
            '<h3 style="margin-top:0;">' + escapeHtml(c.title) + '</h3>' +
            '<ul>' + c.items.map(function (it) { return '<li>' + escapeHtml(it) + '</li>'; }).join('') + '</ul>' +
          '</article>'
        );
      }).join('');
    }

    var tbody = document.getElementById('about-sources-tbody');
    if (tbody) {
      tbody.innerHTML = DATA.dataSourcesRegistry.map(function (s) {
        var name = state.lang === 'hi' ? s.nameHi : s.nameEn;
        var cov = state.lang === 'hi' ? s.coverageHi : s.coverageEn;
        var det = state.lang === 'hi' ? s.detailsHi : s.detailsEn;
        return (
          '<tr>' +
            '<td><strong>' + escapeHtml(name) + '</strong><br/><a href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener noreferrer" class="small-text">' + escapeHtml(s.url) + '</a></td>' +
            '<td>' + escapeHtml(s.date) + '</td>' +
            '<td>' + escapeHtml(cov) + '</td>' +
            '<td><span class="pill pill-' + s.dataType + '">' + escapeHtml(dict.dataType[s.dataType]) + '</span></td>' +
            '<td>' + escapeHtml(det) + '</td>' +
          '</tr>'
        );
      }).join('');
    }
  }

  /* ==================== AQUAASSIST FLOATING DRAWER ==================== */
  function updateChatContextPill(customLabel) {
    var dict = getDict();
    var pill = document.getElementById('chat-context-pill');
    if (!pill) return;
    var secName = (dict.sectionNames && dict.sectionNames[state.activeSection]) || state.activeSection;
    var label = customLabel || secName;
    pill.textContent = dict.chat.contextPrefix + ': ' + label;
  }

  function openChatDrawer(customLabel) {
    var drawer = document.getElementById('aquaassist-drawer');
    var fab = document.getElementById('fab-aquaassist');
    if (!drawer) return;
    drawer.classList.remove('hidden');
    if (fab) fab.setAttribute('aria-expanded', 'true');
    updateChatContextPill(customLabel);
    var input = document.getElementById('chat-input');
    if (input) input.focus();
  }

  function closeChatDrawer() {
    var drawer = document.getElementById('aquaassist-drawer');
    var fab = document.getElementById('fab-aquaassist');
    if (!drawer) return;
    drawer.classList.add('hidden');
    if (fab) fab.setAttribute('aria-expanded', 'false');
  }

  function renderChatQuickPrompts() {
    var dict = getDict();
    var el = document.getElementById('quick-prompts');
    if (!el) return;
    el.innerHTML = dict.chat.prompts.map(function (p) {
      return '<button type="button" class="quick-btn">' + escapeHtml(p) + '</button>';
    }).join('');
  }

  function renderChatMessages() {
    var dict = getDict();
    var box = document.getElementById('chat-messages');
    if (!box) return;

    if (state.chatHistory.length === 0) {
      state.chatHistory.push({ sender: 'bot', text: dict.chat.welcome, isWelcome: true });
    } else if (state.chatHistory[0].isWelcome) {
      state.chatHistory[0].text = dict.chat.welcome;
    }

    box.innerHTML = state.chatHistory.map(function (m) {
      return '<div class="chat-msg ' + m.sender + '">' + escapeHtml(m.text) + '</div>';
    }).join('');
    box.scrollTop = box.scrollHeight;
  }

  function handleChatSubmit(text, overrideContext) {
    var clean = text.trim();
    if (!clean) return;
    state.chatHistory.push({ sender: 'user', text: clean });
    var ctx = overrideContext || state.chatContext || { activeSection: state.activeSection };
    var replyText = CHAT.reply(clean, state.lang, DATA, MODELS, ctx);
    state.chatHistory.push({ sender: 'bot', text: replyText });
    renderChatMessages();
  }

  function handleTopicAsk(topic) {
    var topicPromptsEn = {
      wtp: 'Explain Jabalpur WTP capacity and historical supply',
      demand: 'Explain Jabalpur water demand vs supply and NRW',
      groundwater: 'What is CGWB groundwater status in Jabalpur?',
      population: 'Explain Jabalpur population growth and water need',
      rainfall: 'Explain Jabalpur monthly rainfall and RWH potential',
      risk: 'Explain the modelled water risk formula',
      fairshare: 'Explain FairShare tanker allocation rules',
      conservation: 'How can households conserve water in Jabalpur?'
    };
    var topicPromptsHi = {
      wtp: 'जबलपुर की WTP क्षमता व आपूर्ति समझाएं',
      demand: 'जबलपुर की जल मांग बनाम आपूर्ति व NRW समझाएं',
      groundwater: 'जबलपुर की CGWB भूजल स्थिति क्या है?',
      population: 'जबलपुर की जनसंख्या वृद्धि व जल आवश्यकता समझाएं',
      rainfall: 'जबलपुर की वर्षा व RWH संभावना समझाएं',
      risk: 'मॉडल जल जोखिम सूत्र समझाएं',
      fairshare: 'फेयरशेयर टैंकर बंटवारा नियम समझाएं',
      conservation: 'जबलपुर में घरेलू जल संरक्षण कैसे करें?'
    };
    var q = (state.lang === 'hi' ? topicPromptsHi[topic] : topicPromptsEn[topic]) || topic;
    state.chatContext = { activeSection: state.activeSection, topic: topic };
    openChatDrawer();
    handleChatSubmit(q, state.chatContext);
  }

  window.AQUAGRID_OPEN_CONTEXT_CHAT = function (label, selectedItem) {
    state.chatContext = { activeSection: 'map', selectedItem: selectedItem };
    openChatDrawer(label);
    var prompt = state.lang === 'hi'
      ? label + ' का विवरण और जोखिम बताएं'
      : 'Explain ' + label + ' details and modelled risk';
    handleChatSubmit(prompt, state.chatContext);
  };

  function switchSection(sectionId) {
    state.activeSection = sectionId;
    state.chatContext = { activeSection: sectionId };
    updateChatContextPill();

    document.querySelectorAll('.page-section').forEach(function (sec) {
      sec.classList.toggle('active', sec.id === 'section-' + sectionId);
    });
    document.querySelectorAll('.nav-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-section') === sectionId);
    });

    document.getElementById('main-nav').classList.remove('open');
    document.getElementById('btn-mobile-menu').setAttribute('aria-expanded', 'false');

    if (sectionId === 'map') {
      MAP.init(DATA, MODELS, function () { return state.lang; }, getDict);
      MAP.invalidateSize();
    }
    if (sectionId === 'statistics') {
      CHARTS.renderStatisticsCharts(state.lang, getDict(), DATA);
    }
    if (sectionId === 'predictions') {
      renderPredictionsSection();
    }
    if (sectionId === 'fairshare') {
      renderFairShareSection();
    }
    if (sectionId === 'conservation') {
      renderConservationSection();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderAll() {
    applyStaticTranslations();
    renderHomeSections();
    renderStatisticsSection();
    renderRiskSection();
    renderPredictionsSection();
    renderFairShareSection();
    renderConservationSection();
    renderHelpSection();
    renderAboutSection();
    renderChatQuickPrompts();
    renderChatMessages();
    MAP.renderLayers(DATA, MODELS, state.lang, getDict());
  }

  function bindEvents() {
    document.getElementById('btn-lang-en').addEventListener('click', function () {
      state.lang = 'en';
      renderAll();
    });
    document.getElementById('btn-lang-hi').addEventListener('click', function () {
      state.lang = 'hi';
      renderAll();
    });

    document.getElementById('btn-mobile-menu').addEventListener('click', function () {
      var nav = document.getElementById('main-nav');
      var isOpen = nav.classList.toggle('open');
      this.setAttribute('aria-expanded', String(isOpen));
    });

    document.querySelectorAll('.nav-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchSection(this.getAttribute('data-section'));
      });
    });
    document.querySelectorAll('[data-goto]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchSection(this.getAttribute('data-goto'));
      });
    });

    // Statistics table toggles
    document.querySelectorAll('.toggle-table-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = document.getElementById(this.getAttribute('data-target'));
        if (target) target.classList.toggle('hidden');
      });
    });

    // Map layer toggles
    document.querySelectorAll('.map-layer-toggle').forEach(function (cb) {
      cb.addEventListener('change', function () {
        MAP.syncToggles();
      });
    });
    document.getElementById('toggle-risk-overlay').addEventListener('change', function () {
      MAP.renderLayers(DATA, MODELS, state.lang, getDict());
    });

    // Predictions sliders & reset
    ['slider-supply-var', 'slider-pop-growth', 'slider-nrw', 'slider-summer'].forEach(function (id) {
      document.getElementById(id).addEventListener('input', renderPredictionsSection);
    });
    document.getElementById('btn-pred-reset').addEventListener('click', function () {
      document.getElementById('slider-supply-var').value = 0;
      document.getElementById('slider-pop-growth').value = 10;
      document.getElementById('slider-nrw').value = 38;
      document.getElementById('slider-summer').value = 1.0;
      renderPredictionsSection();
    });

    // FairShare controls + inline demand/priority edits
    document.getElementById('slider-fair-supply').addEventListener('input', renderFairShareSection);
    document.getElementById('select-tanker-cap').addEventListener('change', renderFairShareSection);
    document.querySelectorAll('input[name="fair-mode"]').forEach(function (r) {
      r.addEventListener('change', renderFairShareSection);
    });
    document.querySelectorAll('input[name="fair-scope"]').forEach(function (r) {
      r.addEventListener('change', function () {
        var slider = document.getElementById('slider-fair-supply');
        if (this.value === 'locality' && Number(slider.value) === 140) {
          slider.value = 90;
        } else if (this.value === 'sector' && Number(slider.value) === 90) {
          slider.value = 140;
        }
        renderFairShareSection();
      });
    });
    document.getElementById('btn-fair-reset').addEventListener('click', function () {
      state.fairSectors = cloneSectors();
      state.fairLocalities = cloneLocalities();
      renderFairShareSection();
    });
    document.getElementById('fair-table-wrap').addEventListener('change', function (e) {
      var target = e.target;
      if (!target) return;
      var demId = target.getAttribute('data-fair-demand');
      var prioId = target.getAttribute('data-fair-priority');
      var checkedScope = document.querySelector('input[name="fair-scope"]:checked');
      var scope = checkedScope ? checkedScope.value : 'sector';
      var list = scope === 'locality' ? state.fairLocalities : state.fairSectors;

      if (demId) {
        var val = Math.max(1, Math.min(300, Number(target.value) || 1));
        list.forEach(function (item) {
          if (item.id === demId) {
            if (scope === 'locality') item.estDemandMld = val;
            else item.demandMld = val;
          }
        });
        renderFairShareSection();
      } else if (prioId) {
        var pVal = Math.max(0.2, Math.min(3.0, Number(target.value) || 1));
        list.forEach(function (item) {
          if (item.id === prioId) {
            item.priorityWeight = Number(pVal.toFixed(2));
          }
        });
        renderFairShareSection();
      }
    });

    // Conservation & Rainwater Calculators
    ['hh-members', 'hh-bathing', 'hh-toilet', 'hh-laundry', 'hh-kitchen', 'hh-cleaning', 'hh-waste', 'rwh-area', 'rwh-rain', 'rwh-efficiency'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', renderConservationSection);
        el.addEventListener('change', renderConservationSection);
      }
    });

    // Citizen Demo Report Form
    document.getElementById('demo-report-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var dict = getDict();
      var cat = document.getElementById('rep-category').value;
      var loc = document.getElementById('rep-locality').value;
      var desc = document.getElementById('rep-desc').value.trim();
      var landmark = document.getElementById('rep-landmark').value.trim();
      if (!desc) return;

      var prio = (cat === 'leakage' || cat === 'quality' || cat === 'disruption') ? 'High' : (cat === 'low_pressure' || cat === 'damage' ? 'Medium' : 'Low');
      var newId = 'DEMO-' + (101 + state.demoReports.length);
      var entry = {
        id: newId,
        category: cat,
        locality: loc,
        description: desc,
        landmark: landmark,
        priority: prio,
        status: 'Demo Logged',
        createdAt: new Date().toISOString().slice(0, 10)
      };

      state.demoReports.unshift(entry);
      saveDemoReports(state.demoReports);
      renderDemoReportsDashboard();

      var confirmEl = document.getElementById('demo-report-confirm');
      if (confirmEl) {
        confirmEl.classList.remove('hidden');
        confirmEl.textContent = formatTemplate(dict.help.confirmMsg, { id: newId });
      }
      this.reset();
    });

    document.getElementById('btn-reset-demo-reports').addEventListener('click', function () {
      state.demoReports = DATA.demoReportsSeed.slice();
      saveDemoReports(state.demoReports);
      var confirmEl = document.getElementById('demo-report-confirm');
      if (confirmEl) confirmEl.classList.add('hidden');
      renderDemoReportsDashboard();
    });

    // Floating AquaAssist Drawer & Context Ask Buttons
    ['fab-aquaassist', 'btn-header-chat', 'btn-hero-chat'].forEach(function (id) {
      var btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', function () { openChatDrawer(); });
      }
    });
    document.getElementById('btn-close-drawer').addEventListener('click', closeChatDrawer);

    document.querySelectorAll('.ask-context-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        handleTopicAsk(this.getAttribute('data-ask-topic'));
      });
    });

    document.getElementById('chat-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var input = document.getElementById('chat-input');
      handleChatSubmit(input.value);
      input.value = '';
    });
    document.getElementById('quick-prompts').addEventListener('click', function (e) {
      if (e.target && e.target.classList.contains('quick-btn')) {
        handleChatSubmit(e.target.textContent);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindEvents();
    renderAll();
  });
})();
