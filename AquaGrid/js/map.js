/**
 * AquaGrid Jabalpur — Interactive City Map (Leaflet + OpenStreetMap)
 */

window.AQUAGRID_MAP = {
  map: null,
  layerGroups: {},
  selectedItem: null,

  zoneColors: {
    source: '#0284c7',
    wtp: '#0d9488',
    storage: '#0369a1',
    residential: '#2563eb',
    commercial: '#d97706',
    industrial: '#7c3aed',
    public: '#16a34a'
  },

  riskColors: {
    high: '#dc2626',
    medium: '#d97706',
    low: '#16a34a'
  },

  init: function (data, models, getLang, getDict) {
    var mapEl = document.getElementById('jabalpur-map');
    var fallbackEl = document.getElementById('map-offline-fallback');

    if (typeof window.L === 'undefined') {
      if (mapEl) mapEl.classList.add('hidden');
      if (fallbackEl) {
        fallbackEl.classList.remove('hidden');
        fallbackEl.innerHTML = '<p>' + getDict().map.offlineMsg + '</p>';
      }
      return;
    }

    if (this.map) return;

    this.map = L.map('jabalpur-map').setView(data.cityCenter, 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.map);

    var keys = ['source', 'wtp', 'storage', 'residential', 'commercial', 'industrial', 'public'];
    for (var i = 0; i < keys.length; i++) {
      this.layerGroups[keys[i]] = L.layerGroup().addTo(this.map);
    }

    this.renderLayers(data, models, getLang(), getDict());
  },

  renderLayers: function (data, models, lang, dict) {
    if (!this.map) return;

    var self = this;
    var showRiskColor = document.getElementById('toggle-risk-overlay').checked;

    Object.keys(this.layerGroups).forEach(function (k) {
      self.layerGroups[k].clearLayers();
    });

    // 1. Verified Infrastructure Markers (Dams & WTPs)
    data.infrastructure.forEach(function (item) {
      var color = self.zoneColors[item.category] || '#0b4f6c';
      var marker = L.circleMarker(item.coords, {
        radius: item.category === 'source' ? 10 : 9,
        color: '#ffffff',
        weight: 2,
        fillColor: color,
        fillOpacity: 0.95
      });

      var name = lang === 'hi' ? item.nameHi : item.nameEn;
      var cap = lang === 'hi' ? item.capacityHi : item.capacityEn;
      var notes = lang === 'hi' ? item.notesHi : item.notesEn;
      var typeBadge = dict.dataType[item.dataType] || item.dataType;

      var popupHtml =
        '<strong>' + name + '</strong><br/>' +
        '<small>' + dict.map.zoneTypes[item.category] + ' • ' + typeBadge + '</small><br/>' +
        '<span>' + cap + '</span><br/>' +
        '<small>' + dict.map.popupCoord + ': ' + item.coords[0].toFixed(4) + ', ' + item.coords[1].toFixed(4) + '</small>';

      marker.bindPopup(popupHtml);
      marker.on('click', function () {
        self.selectedItem = { kind: 'infra', data: item };
        self.updateSelectedPanel(lang, dict, models, data);
      });

      if (self.layerGroups[item.category]) {
        marker.addTo(self.layerGroups[item.category]);
      }

      // Also represent verified raw-water storage reservoirs on the Storage layer
      if (item.category === 'source' && self.layerGroups.storage) {
        var storageRing = L.circle(item.coords, {
          radius: item.id === 'bargi-dam' ? 2200 : 1200,
          color: self.zoneColors.storage,
          weight: 2,
          dashArray: '5 4',
          fillColor: '#38bdf8',
          fillOpacity: 0.14
        });
        storageRing.bindPopup(
          '<strong>' + name + '</strong><br/>' +
          '<small>' + dict.map.zoneTypes.storage + ' • ' + typeBadge + '</small><br/>' +
          '<span>' + cap + '</span><br/>' +
          '<small>' + dict.map.storageGapText + '</small>'
        );
        storageRing.on('click', function () {
          self.selectedItem = { kind: 'storage', data: item };
          self.updateSelectedPanel(lang, dict, models, data);
        });
        storageRing.addTo(self.layerGroups.storage);
      }
    });

    // 2. Approximate Locality Zones
    data.localityZones.forEach(function (zone) {
      var risk = models.computeRiskScore(zone, data.riskWeights);
      var fillColor = showRiskColor
        ? self.riskColors[risk.level]
        : (self.zoneColors[zone.zoneType] || '#2563eb');

      var circle = L.circle(zone.coords, {
        radius: zone.radiusMeters,
        color: fillColor,
        weight: 2,
        fillColor: fillColor,
        fillOpacity: showRiskColor ? 0.30 : 0.18
      });

      var name = lang === 'hi' ? zone.nameHi : zone.nameEn;
      var riskLabel = dict.risk.levels[risk.level];

      var popupHtml =
        '<strong>' + name + '</strong><br/>' +
        '<small>' + dict.map.popupZoneType + ': ' + dict.map.zoneTypes[zone.zoneType] + '</small><br/>' +
        '<span>' + dict.map.popupRisk + ': <strong>' + risk.score + '/100 (' + riskLabel + ')</strong></span><br/>' +
        '<small>' + dict.map.popupCoverage + ': ' + zone.coveragePct + '%</small>';

      circle.bindPopup(popupHtml);
      circle.on('click', function () {
        self.selectedItem = { kind: 'zone', data: zone, risk: risk };
        self.updateSelectedPanel(lang, dict, models, data);
      });

      if (self.layerGroups[zone.zoneType]) {
        circle.addTo(self.layerGroups[zone.zoneType]);
      }
    });

    this.syncToggles();
    if (this.selectedItem) {
      this.updateSelectedPanel(lang, dict, models, data);
    }
  },

  syncToggles: function () {
    if (!this.map) return;
    var self = this;
    var boxes = document.querySelectorAll('.map-layer-toggle');
    boxes.forEach(function (cb) {
      var group = self.layerGroups[cb.value];
      if (!group) return;
      if (cb.checked) {
        if (!self.map.hasLayer(group)) self.map.addLayer(group);
      } else {
        if (self.map.hasLayer(group)) self.map.removeLayer(group);
      }
    });
  },

  invalidateSize: function () {
    if (this.map) {
      var m = this.map;
      setTimeout(function () {
        m.invalidateSize();
      }, 150);
    }
  },

  updateSelectedPanel: function (lang, dict, models, data) {
    var panel = document.getElementById('map-selected-info');
    if (!panel) return;
    if (!this.selectedItem) {
      panel.innerHTML = '<p class="muted">' + dict.map.clickHint + '</p>';
      return;
    }

    if (this.selectedItem.kind === 'infra' || this.selectedItem.kind === 'storage') {
      var item = this.selectedItem.data;
      var itemName = lang === 'hi' ? item.nameHi : item.nameEn;
      var storageExtra = this.selectedItem.kind === 'storage'
        ? '<p class="small-text" style="margin:6px 0;color:#0369a1;"><strong>' + dict.map.storageNoteLabel + ':</strong> ' + dict.map.storageGapText + '</p>'
        : '';
      panel.innerHTML =
        '<h4 style="margin:0 0 4px 0;">' + itemName + '</h4>' +
        '<span class="pill pill-' + item.dataType + '">' + dict.dataType[item.dataType] + '</span>' +
        '<p style="margin:8px 0 4px 0;"><strong>' + (lang === 'hi' ? item.capacityHi : item.capacityEn) + '</strong></p>' +
        '<p class="muted" style="margin:0 0 6px 0;">' + (lang === 'hi' ? item.notesHi : item.notesEn) + '</p>' +
        storageExtra +
        '<small class="muted">' + dict.metaLabels.source + ': ' + item.source + '<br/>' +
        dict.map.popupCoord + ': ' + item.coords[0].toFixed(4) + ', ' + item.coords[1].toFixed(4) + '</small>' +
        '<div style="margin-top:10px;"><button type="button" class="btn btn-primary btn-sm" id="btn-ask-map-area">' +
          dict.map.askAboutArea +
        '</button></div>';
    } else {
      var zone = this.selectedItem.data;
      var risk = models.computeRiskScore(zone, data.riskWeights);
      var zoneName = lang === 'hi' ? zone.nameHi : zone.nameEn;
      panel.innerHTML =
        '<h4 style="margin:0 0 4px 0;">' + zoneName + '</h4>' +
        '<span class="pill risk-badge-' + risk.level + '">' + dict.risk.levels[risk.level] + ' (' + risk.score + '/100)</span>' +
        '<p style="margin:8px 0 4px 0;">' + (lang === 'hi' ? zone.reasonHi : zone.reasonEn) + '</p>' +
        '<small class="muted">' + dict.map.popupCoverage + ': ' + zone.coveragePct + '% • ' +
        (lang === 'hi' ? zone.uncertaintyHi : zone.uncertaintyEn) + '</small>' +
        '<div style="margin-top:10px;"><button type="button" class="btn btn-primary btn-sm" id="btn-ask-map-area">' +
          dict.map.askAboutArea +
        '</button></div>';
    }

    var askBtn = document.getElementById('btn-ask-map-area');
    if (askBtn && typeof window.AQUAGRID_OPEN_CONTEXT_CHAT === 'function') {
      var selected = this.selectedItem;
      askBtn.addEventListener('click', function () {
        var label = lang === 'hi' ? selected.data.nameHi : selected.data.nameEn;
        window.AQUAGRID_OPEN_CONTEXT_CHAT(label, selected);
      });
    }
  }
};
