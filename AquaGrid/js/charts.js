/**
 * AquaGrid Jabalpur — Chart Rendering (Chart.js + Bilingual Fallback)
 */

window.AQUAGRID_CHARTS = {
  instances: {},

  destroyIfExists: function (id) {
    if (this.instances[id]) {
      this.instances[id].destroy();
      delete this.instances[id];
    }
  },

  showFallback: function (canvasId, fallbackId, lines) {
    var canvas = document.getElementById(canvasId);
    var box = document.getElementById(fallbackId);
    if (canvas) canvas.classList.add('hidden');
    if (box) {
      box.classList.remove('hidden');
      box.innerHTML = lines.map(function (l) { return '<p style="margin:4px 0;">' + l + '</p>'; }).join('');
    }
  },

  hideFallback: function (canvasId, fallbackId) {
    var canvas = document.getElementById(canvasId);
    var box = document.getElementById(fallbackId);
    if (canvas) canvas.classList.remove('hidden');
    if (box) box.classList.add('hidden');
  },

  renderStatisticsCharts: function (lang, dict, data) {
    var labels = dict.stats.chartLabels;
    var hasChartJs = typeof window.Chart !== 'undefined';

    // 1. WTP Capacities vs Historical Utilization
    if (!hasChartJs) {
      this.showFallback('chart-wtp', 'chart-wtp-fallback', [
        '<strong>' + dict.stats.fallbackNote + '</strong>',
        data.wtpBreakdown.map(function (w) {
          var name = lang === 'hi' ? w.nameHi : w.nameEn;
          return name + ': ' + w.installedMld + ' MLD (' + labels.utilized + ': ' + w.historicalUtilizedMld + ' MLD)';
        }).join('<br/>')
      ]);
    } else {
      this.hideFallback('chart-wtp', 'chart-wtp-fallback');
      this.destroyIfExists('wtp');
      this.instances.wtp = new Chart(document.getElementById('chart-wtp'), {
        type: 'bar',
        data: {
          labels: data.wtpBreakdown.map(function (w) { return lang === 'hi' ? w.nameHi : w.nameEn; }),
          datasets: [
            {
              label: labels.installed,
              data: data.wtpBreakdown.map(function (w) { return w.installedMld; }),
              backgroundColor: '#0b4f6c'
            },
            {
              label: labels.utilized,
              data: data.wtpBreakdown.map(function (w) { return w.historicalUtilizedMld; }),
              backgroundColor: '#38bdf8'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { y: { beginAtZero: true } }
        }
      });
    }

    // 2. Sectoral Demand Breakdown
    if (!hasChartJs) {
      this.showFallback('chart-demand', 'chart-demand-fallback', [
        '<strong>' + dict.stats.fallbackNote + '</strong>',
        data.sectorDemandBaseline.map(function (s) {
          return (lang === 'hi' ? s.nameHi : s.nameEn) + ': ' + s.demandMld + ' MLD';
        }).join('<br/>')
      ]);
    } else {
      this.hideFallback('chart-demand', 'chart-demand-fallback');
      this.destroyIfExists('demand');
      this.instances.demand = new Chart(document.getElementById('chart-demand'), {
        type: 'doughnut',
        data: {
          labels: data.sectorDemandBaseline.map(function (s) { return lang === 'hi' ? s.nameHi : s.nameEn; }),
          datasets: [
            {
              label: labels.demand,
              data: data.sectorDemandBaseline.map(function (s) { return s.demandMld; }),
              backgroundColor: ['#16a34a', '#2563eb', '#d97706', '#7c3aed']
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false
        }
      });
    }

    // 3. CGWB Groundwater Balance
    var gw = data.groundwaterMetrics.chartValuesHaM;
    if (!hasChartJs) {
      this.showFallback('chart-gw', 'chart-gw-fallback', [
        '<strong>' + dict.stats.fallbackNote + '</strong>',
        labels.recharge + ': ' + data.groundwaterMetrics.rechargeRangeHaM + ' ha.m',
        labels.extractable + ': ' + data.groundwaterMetrics.extractableRangeHaM + ' ha.m',
        labels.extraction + ': ' + data.groundwaterMetrics.extractionRangeHaM + ' ha.m'
      ]);
    } else {
      this.hideFallback('chart-gw', 'chart-gw-fallback');
      this.destroyIfExists('gw');
      this.instances.gw = new Chart(document.getElementById('chart-gw'), {
        type: 'bar',
        data: {
          labels: [labels.recharge, labels.extractable, labels.extraction],
          datasets: [
            {
              label: 'CGWB (ha.m)',
              data: [gw.recharge, gw.extractable, gw.extraction],
              backgroundColor: ['#0e7490', '#0284c7', '#16a34a']
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true } }
        }
      });
    }

    // 4. Population & Water Need Trend
    if (!hasChartJs) {
      this.showFallback('chart-trend', 'chart-trend-fallback', [
        '<strong>' + dict.stats.fallbackNote + '</strong>',
        data.populationTrend.map(function (p) {
          return (lang === 'hi' ? p.yearHi : p.year) + ': ' + p.popLakhs + ' Lakh → ' + p.estGrossNeedMld + ' MLD';
        }).join('<br/>')
      ]);
    } else {
      this.hideFallback('chart-trend', 'chart-trend-fallback');
      this.destroyIfExists('trend');
      this.instances.trend = new Chart(document.getElementById('chart-trend'), {
        type: 'line',
        data: {
          labels: data.populationTrend.map(function (p) { return lang === 'hi' ? p.yearHi : p.year; }),
          datasets: [
            {
              label: labels.needMld,
              data: data.populationTrend.map(function (p) { return p.estGrossNeedMld; }),
              borderColor: '#0b4f6c',
              backgroundColor: 'rgba(11, 79, 108, 0.14)',
              fill: true,
              tension: 0.25
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { y: { beginAtZero: false } }
        }
      });
    }

    // 5. IMD Normal Monthly Rainfall Distribution
    if (!hasChartJs) {
      this.showFallback('chart-rain-stats', 'chart-rain-stats-fallback', [
        '<strong>' + dict.stats.fallbackNote + '</strong>',
        data.monthlyRainfallMm.map(function (m) {
          return (lang === 'hi' ? m.monthHi : m.monthEn) + ': ' + m.mm + ' mm';
        }).join(' • ')
      ]);
    } else {
      this.hideFallback('chart-rain-stats', 'chart-rain-stats-fallback');
      this.destroyIfExists('rainStats');
      this.instances.rainStats = new Chart(document.getElementById('chart-rain-stats'), {
        type: 'bar',
        data: {
          labels: data.monthlyRainfallMm.map(function (m) { return lang === 'hi' ? m.monthHi : m.monthEn; }),
          datasets: [
            {
              label: labels.rainfallMm,
              data: data.monthlyRainfallMm.map(function (m) { return m.mm; }),
              backgroundColor: data.monthlyRainfallMm.map(function (m) {
                return m.mm >= 100 ? '#0284c7' : '#94a3b8';
              })
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { y: { beginAtZero: true } }
        }
      });
    }
  },

  renderPredictionChart: function (dict, result) {
    var labels = dict.pred.chartLabels;
    if (typeof window.Chart === 'undefined') {
      this.showFallback('chart-pred', 'chart-pred-fallback', [
        labels.produced + ': ' + result.producedMld + ' MLD',
        labels.netDelivered + ': ' + result.netDeliveredMld + ' MLD',
        labels.demand + ': ' + result.demandMld + ' MLD'
      ]);
      return;
    }
    this.hideFallback('chart-pred', 'chart-pred-fallback');
    this.destroyIfExists('pred');
    this.instances.pred = new Chart(document.getElementById('chart-pred'), {
      type: 'bar',
      data: {
        labels: [labels.produced, labels.netDelivered, labels.demand],
        datasets: [
          {
            label: 'MLD',
            data: [result.producedMld, result.netDeliveredMld, result.demandMld],
            backgroundColor: ['#0284c7', '#0d9488', result.balanceMld < 0 ? '#dc2626' : '#2563eb']
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } }
      }
    });
  },

  renderFairShareChart: function (lang, dict, fairResult) {
    var labels = dict.fair.chartLabels;
    if (typeof window.Chart === 'undefined') {
      this.showFallback('chart-fairshare', 'chart-fairshare-fallback', fairResult.rows.map(function (r) {
        return (lang === 'hi' ? r.nameHi : r.nameEn) + ': ' + r.allocatedMld + ' / ' + r.demandMld + ' MLD';
      }));
      return;
    }
    this.hideFallback('chart-fairshare', 'chart-fairshare-fallback');
    this.destroyIfExists('fair');
    this.instances.fair = new Chart(document.getElementById('chart-fairshare'), {
      type: 'bar',
      data: {
        labels: fairResult.rows.map(function (r) { return lang === 'hi' ? r.nameHi : r.nameEn; }),
        datasets: [
          {
            label: labels.demand,
            data: fairResult.rows.map(function (r) { return r.demandMld; }),
            backgroundColor: '#94a3b8'
          },
          {
            label: labels.allocated,
            data: fairResult.rows.map(function (r) { return r.allocatedMld; }),
            backgroundColor: '#0b4f6c'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true } }
      }
    });
  },

  renderHouseholdChart: function (dict, hhResult) {
    var labels = dict.cons.chartLabels;
    var b = hhResult.breakdown;
    var values = [b.bathing, b.toilet, b.laundry, b.kitchen, b.cleaningGarden, b.leakWaste];
    var names = [labels.bathing, labels.toilet, labels.laundry, labels.kitchen, labels.cleaning, labels.waste];

    if (typeof window.Chart === 'undefined') {
      this.showFallback('chart-household', 'chart-household-fallback', names.map(function (n, i) {
        return n + ': ' + values[i] + ' L/day';
      }));
      return;
    }
    this.hideFallback('chart-household', 'chart-household-fallback');
    this.destroyIfExists('household');
    this.instances.household = new Chart(document.getElementById('chart-household'), {
      type: 'doughnut',
      data: {
        labels: names,
        datasets: [
          {
            data: values,
            backgroundColor: ['#0284c7', '#0d9488', '#2563eb', '#16a34a', '#d97706', '#dc2626']
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  },

  renderRwhChart: function (lang, dict, rwhResult) {
    if (typeof window.Chart === 'undefined') {
      this.showFallback('chart-rwh', 'chart-rwh-fallback', rwhResult.monthly.map(function (m) {
        return (lang === 'hi' ? m.monthHi : m.monthEn) + ': ' + m.litres + ' L';
      }));
      return;
    }
    this.hideFallback('chart-rwh', 'chart-rwh-fallback');
    this.destroyIfExists('rwh');
    this.instances.rwh = new Chart(document.getElementById('chart-rwh'), {
      type: 'bar',
      data: {
        labels: rwhResult.monthly.map(function (m) { return lang === 'hi' ? m.monthHi : m.monthEn; }),
        datasets: [
          {
            label: dict.cons.rwhChartLabel,
            data: rwhResult.monthly.map(function (m) { return m.litres; }),
            backgroundColor: '#0d9488'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true } }
      }
    });
  }
};
