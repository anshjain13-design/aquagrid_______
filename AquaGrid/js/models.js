/**
 * AquaGrid Jabalpur — Transparent Simulation & Risk Models
 * All equations are simple, documented, and client-side.
 */

window.AQUAGRID_MODELS = {
  /**
   * Computes a modelled locality water risk score (0–100) from weighted factors.
   */
  computeRiskScore: function (zone, weights) {
    var total = 0;
    for (var i = 0; i < weights.length; i++) {
      var w = weights[i];
      total += (zone.factors[w.id] || 0) * w.weight;
    }
    var score = Math.round(total);
    var level = 'low';
    if (score >= 65) {
      level = 'high';
    } else if (score >= 45) {
      level = 'medium';
    }
    return { score: score, level: level };
  },

  /**
   * Computes daily citywide water balance (MLD) for the Predictions simulator.
   */
  computePrediction: function (params) {
    var baseCapacityMld = 178; // Lalpur 97 + Ranjhi 54 + Bhongadwar 27
    var baseDemandMld = 190;   // Illustrative 2026 baseline across 4 sectors

    var producedMld = baseCapacityMld * (1 + params.supplyVarPct / 100);
    var netDeliveredMld = producedMld * (1 - params.nrwPct / 100);
    var demandMld = baseDemandMld * (1 + params.popGrowthPct / 100) * params.seasonMult;
    var balanceMld = netDeliveredMld - demandMld;

    return {
      producedMld: Number(producedMld.toFixed(1)),
      netDeliveredMld: Number(netDeliveredMld.toFixed(1)),
      demandMld: Number(demandMld.toFixed(1)),
      balanceMld: Number(balanceMld.toFixed(1))
    };
  },

  /**
   * Computes FairShare sector allocations while strictly guaranteeing:
   * totalAllocated <= availableMld
   */
  computeFairShare: function (availableMld, mode, sectors) {
    var totalDemand = 0;
    for (var i = 0; i < sectors.length; i++) {
      totalDemand += sectors[i].demandMld;
    }

    var results = [];
    var remaining = availableMld;
    var defaultPriority = { public: 1.6, residential: 1.4, commercial: 0.95, industrial: 0.8 };

    if (mode === 'equal') {
      var equalShare = Number((availableMld / sectors.length).toFixed(1));
      for (var j = 0; j < sectors.length; j++) {
        var s = sectors[j];
        var alloc = Math.min(equalShare, remaining);
        alloc = Number(alloc.toFixed(1));
        remaining = Math.max(0, Number((remaining - alloc).toFixed(1)));
        results.push({
          id: s.id,
          nameEn: s.nameEn,
          nameHi: s.nameHi,
          demandMld: s.demandMld,
          priorityWeight: s.priorityWeight || defaultPriority[s.id] || 1.0,
          allocatedMld: alloc
        });
      }
    } else if (mode === 'demand') {
      var scale = totalDemand > 0 ? Math.min(1, availableMld / totalDemand) : 0;
      for (var k = 0; k < sectors.length; k++) {
        var sec = sectors[k];
        var rawAlloc = Number((sec.demandMld * scale).toFixed(1));
        var safeAlloc = Math.min(rawAlloc, remaining);
        safeAlloc = Number(safeAlloc.toFixed(1));
        remaining = Math.max(0, Number((remaining - safeAlloc).toFixed(1)));
        results.push({
          id: sec.id,
          nameEn: sec.nameEn,
          nameHi: sec.nameHi,
          demandMld: sec.demandMld,
          priorityWeight: sec.priorityWeight || defaultPriority[sec.id] || 1.0,
          allocatedMld: safeAlloc
        });
      }
    } else {
      // Priority-based allocation (ordered by priorityWeight descending)
      var sortedSectors = sectors.slice().sort(function (a, b) {
        var wa = a.priorityWeight || defaultPriority[a.id] || 1.0;
        var wb = b.priorityWeight || defaultPriority[b.id] || 1.0;
        return wb - wa;
      });
      var mapById = {};
      for (var p = 0; p < sortedSectors.length; p++) {
        var found = sortedSectors[p];
        var give = Math.min(found.demandMld, remaining);
        give = Number(give.toFixed(1));
        remaining = Math.max(0, Number((remaining - give).toFixed(1)));
        mapById[found.id] = give;
      }
      for (var r = 0; r < sectors.length; r++) {
        var item = sectors[r];
        results.push({
          id: item.id,
          nameEn: item.nameEn,
          nameHi: item.nameHi,
          demandMld: item.demandMld,
          priorityWeight: item.priorityWeight || defaultPriority[item.id] || 1.0,
          allocatedMld: mapById[item.id] || 0
        });
      }
    }

    var totalAllocated = 0;
    for (var m = 0; m < results.length; m++) {
      var row = results[m];
      totalAllocated += row.allocatedMld;
      row.shortageMld = Math.max(0, Number((row.demandMld - row.allocatedMld).toFixed(1)));
      row.metPct = row.demandMld > 0
        ? Math.min(100, Math.round((row.allocatedMld / row.demandMld) * 100))
        : 100;
    }
    totalAllocated = Number(totalAllocated.toFixed(1));

    // Final hard safety assertion
    if (totalAllocated > availableMld) {
      totalAllocated = availableMld;
    }

    return {
      rows: results,
      totalDemand: Number(totalDemand.toFixed(1)),
      totalAllocated: totalAllocated,
      availableMld: availableMld
    };
  },

  /**
   * Computes locality-level simulated shortage alerts under current prediction scenario.
   */
  computeLocalityAlerts: function (predResult, params, zones, weights) {
    var cityDeficitRatio = predResult.demandMld > 0
      ? Math.max(0, (predResult.demandMld - predResult.netDeliveredMld) / predResult.demandMld)
      : 0;

    var alerts = [];
    for (var i = 0; i < zones.length; i++) {
      var z = zones[i];
      var baseRisk = this.computeRiskScore(z, weights).score;
      // Scenario stress adjustment (dry monsoon + high NRW + summer amplify vulnerable localities)
      var dryBoost = params.supplyVarPct < 0 ? Math.abs(params.supplyVarPct) * (z.factors.sourceVuln / 100) * 0.6 : 0;
      var nrwBoost = Math.max(0, params.nrwPct - 30) * (z.factors.reliabilityGap / 100) * 0.45;
      var summerBoost = (params.seasonMult - 1) * 40;
      var scenarioScore = Math.min(100, Math.round(baseRisk + dryBoost + nrwBoost + summerBoost + cityDeficitRatio * 35));

      var severity = 'low';
      if (scenarioScore >= 72) {
        severity = 'high';
      } else if (scenarioScore >= 52) {
        severity = 'medium';
      }

      alerts.push({
        id: z.id,
        nameEn: z.nameEn,
        nameHi: z.nameHi,
        baseScore: baseRisk,
        scenarioScore: scenarioScore,
        severity: severity
      });
    }
    alerts.sort(function (a, b) { return b.scenarioScore - a.scenarioScore; });
    return alerts;
  },

  /**
   * Computes Ward/Locality FairShare + Simulated Tanker Allocation.
   * Strictly enforces: totalAllocated <= availableMld
   */
  computeLocalityFairShare: function (availableMld, tankerCapKl, mode, localities) {
    var totalDemand = 0;
    var totalWeighted = 0;
    for (var i = 0; i < localities.length; i++) {
      totalDemand += localities[i].estDemandMld;
      totalWeighted += localities[i].estDemandMld * localities[i].priorityWeight;
    }

    var rows = [];
    var remaining = availableMld;
    var capKl = Math.max(1, tankerCapKl || 10);

    if (mode === 'equal') {
      var share = Number((availableMld / localities.length).toFixed(1));
      for (var j = 0; j < localities.length; j++) {
        var loc = localities[j];
        var alloc = Math.min(share, remaining);
        alloc = Number(alloc.toFixed(1));
        remaining = Math.max(0, Number((remaining - alloc).toFixed(1)));
        rows.push({ loc: loc, allocatedMld: alloc });
      }
    } else if (mode === 'demand') {
      var scale = totalDemand > 0 ? Math.min(1, availableMld / totalDemand) : 0;
      for (var k = 0; k < localities.length; k++) {
        var locD = localities[k];
        var raw = Number((locD.estDemandMld * scale).toFixed(1));
        var safe = Math.min(raw, remaining);
        safe = Number(safe.toFixed(1));
        remaining = Math.max(0, Number((remaining - safe).toFixed(1)));
        rows.push({ loc: locD, allocatedMld: safe });
      }
    } else {
      // Priority-weighted FairShare (capped at each locality's demand, leftover redistributed)
      var allocMap = {};
      for (var p = 0; p < localities.length; p++) {
        var lp = localities[p];
        var target = totalWeighted > 0
          ? availableMld * ((lp.estDemandMld * lp.priorityWeight) / totalWeighted)
          : 0;
        var capped = Math.min(lp.estDemandMld, Number(target.toFixed(1)), remaining);
        capped = Number(capped.toFixed(1));
        allocMap[lp.id] = capped;
        remaining = Math.max(0, Number((remaining - capped).toFixed(1)));
      }
      // Second pass if leftover supply remains and some localities still have unmet demand
      if (remaining > 0.1) {
        var sortedByPriority = localities.slice().sort(function (a, b) {
          return b.priorityWeight - a.priorityWeight;
        });
        for (var s = 0; s < sortedByPriority.length && remaining > 0.05; s++) {
          var item = sortedByPriority[s];
          var needMore = Number((item.estDemandMld - allocMap[item.id]).toFixed(1));
          if (needMore > 0) {
            var extra = Math.min(needMore, remaining);
            allocMap[item.id] = Number((allocMap[item.id] + extra).toFixed(1));
            remaining = Math.max(0, Number((remaining - extra).toFixed(1)));
          }
        }
      }
      for (var q = 0; q < localities.length; q++) {
        rows.push({ loc: localities[q], allocatedMld: allocMap[localities[q].id] || 0 });
      }
    }

    var totalAllocated = 0;
    var totalShortage = 0;
    var totalTankerTrips = 0;
    var formatted = [];

    for (var m = 0; m < rows.length; m++) {
      var l = rows[m].loc;
      var a = rows[m].allocatedMld;
      var shortage = Math.max(0, Number((l.estDemandMld - a).toFixed(1)));
      var metPct = l.estDemandMld > 0 ? Math.min(100, Math.round((a / l.estDemandMld) * 100)) : 100;
      // Simulated relief tanker trips needed to cover remaining shortage (1 MLD = 1000 KL)
      var tripsForShortage = Math.round((shortage * 1000) / capKl);
      totalAllocated += a;
      totalShortage += shortage;
      totalTankerTrips += tripsForShortage;

      formatted.push({
        id: l.id,
        nameEn: l.nameEn,
        nameHi: l.nameHi,
        demandMld: l.estDemandMld,
        priorityWeight: l.priorityWeight,
        essentialNoteEn: l.essentialNoteEn,
        essentialNoteHi: l.essentialNoteHi,
        allocatedMld: a,
        shortageMld: shortage,
        metPct: metPct,
        reliefTankers: tripsForShortage
      });
    }

    totalAllocated = Number(totalAllocated.toFixed(1));
    if (totalAllocated > availableMld) {
      totalAllocated = availableMld;
    }

    return {
      rows: formatted,
      totalDemand: Number(totalDemand.toFixed(1)),
      totalAllocated: totalAllocated,
      totalShortage: Number(totalShortage.toFixed(1)),
      totalTankerTrips: totalTankerTrips,
      availableMld: availableMld
    };
  },

  /**
   * Computes household daily/monthly consumption and conservation potential.
   */
  computeHouseholdUsage: function (inputs) {
    var members = Math.max(1, inputs.members || 4);
    var bathing = Math.max(0, inputs.bathingPerPersonL || 0) * members;
    var toilet = Math.max(0, inputs.toiletPerPersonL || 0) * members;
    var laundry = Math.max(0, inputs.laundryDailyL || 0);
    var kitchen = Math.max(0, inputs.kitchenDailyL || 0);
    var cleaningGarden = Math.max(0, inputs.cleaningGardenL || 0);
    var leakWaste = Math.max(0, inputs.estimatedLeakWasteL || 0);

    var dailyTotalL = Math.round(bathing + toilet + laundry + kitchen + cleaningGarden + leakWaste);
    var monthlyKl = Number(((dailyTotalL * 30) / 1000).toFixed(2));
    var annualKl = Number(((dailyTotalL * 365) / 1000).toFixed(1));
    var lpcd = Math.round(dailyTotalL / members);
    var cpheeoNorm = 135;
    var diffFromNormPct = Math.round(((lpcd - cpheeoNorm) / cpheeoNorm) * 100);

    // Realistic savings: fixing leaks + 20% bathing/cleaning efficiency + RO reuse
    var potentialDailySavingsL = Math.round(
      leakWaste + bathing * 0.20 + cleaningGarden * 0.30
    );
    var potentialMonthlySavingsL = potentialDailySavingsL * 30;

    return {
      members: members,
      dailyTotalL: dailyTotalL,
      monthlyKl: monthlyKl,
      annualKl: annualKl,
      lpcd: lpcd,
      cpheeoNorm: cpheeoNorm,
      diffFromNormPct: diffFromNormPct,
      potentialDailySavingsL: potentialDailySavingsL,
      potentialMonthlySavingsL: potentialMonthlySavingsL,
      breakdown: {
        bathing: Math.round(bathing),
        toilet: Math.round(toilet),
        laundry: Math.round(laundry),
        kitchen: Math.round(kitchen),
        cleaningGarden: Math.round(cleaningGarden),
        leakWaste: Math.round(leakWaste)
      }
    };
  },

  /**
   * Computes Rainwater Harvesting Potential:
   * Potential (Litres) = Roof Area (m2) * Rainfall (mm) * Collection Efficiency
   */
  computeRainwaterHarvesting: function (inputs, monthlyRainfallMm, householdAnnualKl) {
    var roofSqm = Math.max(10, inputs.roofSqm || 100);
    var annualMm = Math.max(100, inputs.annualRainfallMm || 1331.1);
    var efficiency = Math.min(0.95, Math.max(0.4, inputs.efficiency || 0.8));

    var annualLitres = Math.round(roofSqm * annualMm * efficiency);
    var annualKl = Number((annualLitres / 1000).toFixed(1));
    var scaleFactor = annualMm / 1331.1;

    var monthly = [];
    for (var i = 0; i < monthlyRainfallMm.length; i++) {
      var m = monthlyRainfallMm[i];
      var mmScaled = m.mm * scaleFactor;
      var litres = Math.round(roofSqm * mmScaled * efficiency);
      monthly.push({
        monthEn: m.monthEn,
        monthHi: m.monthHi,
        mm: Number(mmScaled.toFixed(1)),
        litres: litres
      });
    }

    var householdAnnualL = Math.max(1000, (householdAnnualKl || 197) * 1000);
    var coveragePct = Math.min(100, Math.round((annualLitres / householdAnnualL) * 100));

    return {
      roofSqm: roofSqm,
      annualMm: annualMm,
      efficiency: efficiency,
      annualLitres: annualLitres,
      annualKl: annualKl,
      coveragePct: coveragePct,
      monthly: monthly
    };
  }
};
