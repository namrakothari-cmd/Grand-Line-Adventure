import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as d3 from 'd3';
import {
  TrendingUp,
  Award,
  Calendar,
  Sparkles,
  Info,
  Maximize2,
  ChevronRight,
  Filter,
  Layers,
  ArrowUpRight,
  Search,
  ExternalLink,
  Crown,
  Skull
} from 'lucide-react';
import {
  PIRATE_BOUNTY_HISTORIES,
  PirateBountyHistory,
  BountyMilestone
} from '../../data/bountyHistoryData';
import { ALL_CHARACTERS } from '../../data/onePieceData';

interface BountyProgressionChartProps {
  initialPirateId?: string;
  onSelectPirate?: (pirateId: string) => void;
}

export const BountyProgressionChart: React.FC<BountyProgressionChartProps> = ({
  initialPirateId = 'luffy',
  onSelectPirate
}) => {
  const [selectedPirateId, setSelectedPirateId] = useState<string>(initialPirateId);
  const [comparisonPirateId, setComparisonPirateId] = useState<string | null>(null);
  const [scaleType, setScaleType] = useState<'log' | 'linear'>('log');
  const [hoveredMilestone, setHoveredMilestone] = useState<{
    milestone: BountyMilestone;
    pirateName: string;
    x: number;
    y: number;
  } | null>(null);
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState<number>(0);
  const [showBenchmarkLines, setShowBenchmarkLines] = useState<boolean>(true);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Retrieve primary and comparison pirate histories
  const primaryPirate: PirateBountyHistory = useMemo(() => {
    if (PIRATE_BOUNTY_HISTORIES[selectedPirateId]) {
      return PIRATE_BOUNTY_HISTORIES[selectedPirateId];
    }
    // Fallback if another character selected
    const char = ALL_CHARACTERS.find((c) => c.id === selectedPirateId);
    const parsedBounty = parseInt((char?.bounty || '100,000,000').replace(/[^0-9]/g, ''), 10) || 100000000;
    return {
      id: selectedPirateId,
      name: char?.name || 'Selected Pirate',
      japaneseName: char?.japaneseName || '',
      epithet: char?.epithet || 'Grand Line Pirate',
      crewName: char?.crewName || 'Pirate Crew',
      photoUrl: char?.photoUrl || '/characters/luffy.jpg',
      initialBounty: Math.round(parsedBounty * 0.1),
      currentBounty: parsedBounty,
      totalIncreases: 2,
      growthMultiplier: '10x Growth',
      milestones: [
        {
          arc: 'Grand Line Debut',
          saga: 'Paradise',
          chapter: 100,
          episode: 50,
          bounty: Math.round(parsedBounty * 0.1),
          bountyFormatted: `฿${(Math.round(parsedBounty * 0.1)).toLocaleString()}`,
          title: 'Initial Bounty Issue',
          reason: 'Entered the Grand Line and established notoriety among Marines.',
          keyIncident: 'First official Wanted poster dispatched by Marine Headquarters.'
        },
        {
          arc: 'New World Campaign',
          saga: 'New World',
          chapter: 1050,
          episode: 1070,
          bounty: parsedBounty,
          bountyFormatted: `฿${parsedBounty.toLocaleString()}`,
          title: 'Current Known Bounty',
          reason: 'Prominent standing across the oceanic territories of the Grand Line.',
          keyIncident: 'Current active bounty registered under World Government archives.'
        }
      ]
    };
  }, [selectedPirateId]);

  const comparisonPirate: PirateBountyHistory | null = useMemo(() => {
    if (!comparisonPirateId || comparisonPirateId === selectedPirateId) return null;
    return PIRATE_BOUNTY_HISTORIES[comparisonPirateId] || null;
  }, [comparisonPirateId, selectedPirateId]);

  // Keep active milestone in bounds
  useEffect(() => {
    setActiveMilestoneIdx(primaryPirate.milestones.length - 1);
  }, [primaryPirate]);

  // D3 Chart Render Effect
  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || 800;
    const height = Math.max(380, Math.min(480, width * 0.5));
    const margin = { top: 40, right: 40, bottom: 65, left: 80 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    // Clear previous elements
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    svg.attr('width', width).attr('height', height).attr('viewBox', `0 0 ${width} ${height}`);

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    // Define Gradients and Filters in <defs>
    const defs = svg.append('defs');

    // Primary Area Gradient (Amber / Gold)
    const primaryGradient = defs
      .append('linearGradient')
      .attr('id', 'bountyAreaGrad')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');
    primaryGradient.append('stop').attr('offset', '0%').attr('stop-color', '#f59e0b').attr('stop-opacity', 0.45);
    primaryGradient.append('stop').attr('offset', '70%').attr('stop-color', '#f59e0b').attr('stop-opacity', 0.08);
    primaryGradient.append('stop').attr('offset', '100%').attr('stop-color', '#f59e0b').attr('stop-opacity', 0.0);

    // Comparison Area Gradient (Cyan / Blue)
    const compGradient = defs
      .append('linearGradient')
      .attr('id', 'compAreaGrad')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');
    compGradient.append('stop').attr('offset', '0%').attr('stop-color', '#06b6d4').attr('stop-opacity', 0.35);
    compGradient.append('stop').attr('offset', '100%').attr('stop-color', '#06b6d4').attr('stop-opacity', 0.0);

    // Glow Filter
    const filter = defs.append('filter').attr('id', 'glow').attr('x', '-20%').attr('y', '-20%').attr('width', '140%').attr('height', '140%');
    filter.append('feGaussianBlur').attr('stdDeviation', '4').attr('result', 'blur');
    filter.append('feComposite').attr('in', 'SourceGraphic').attr('in2', 'blur').attr('operator', 'over');

    // Milestones Data for Primary
    const primaryData = primaryPirate.milestones;

    // X Scale: Arc names
    // If comparing, unify arc points
    const allArcs = primaryData.map((d) => d.arc);
    if (comparisonPirate) {
      comparisonPirate.milestones.forEach((m) => {
        if (!allArcs.includes(m.arc)) allArcs.push(m.arc);
      });
    }

    const xScale = d3.scalePoint().domain(allArcs).range([0, innerWidth]).padding(0.4);

    // Y Scale: Min & Max Bounties
    let allBounties = primaryData.map((d) => d.bounty);
    if (comparisonPirate) {
      allBounties = allBounties.concat(comparisonPirate.milestones.map((d) => d.bounty));
    }
    const maxBounty = Math.max(5000000000, d3.max(allBounties) || 3000000000);
    const minBounty = scaleType === 'log' ? Math.max(10, d3.min(allBounties.filter((b) => b > 0)) || 1000000) : 0;

    const yScale =
      scaleType === 'log'
        ? d3.scaleLog().domain([minBounty, maxBounty * 1.25]).range([innerHeight, 0])
        : d3.scaleLinear().domain([0, maxBounty * 1.15]).range([innerHeight, 0]);

    const yTicks = scaleType === 'log' ? [1000000, 30000000, 100000000, 500000000, 1500000000, 3000000000, 5000000000] : 6;
    const yAxisGrid = d3
      .axisLeft(yScale as any)
      .tickSize(-innerWidth)
      .tickFormat(() => '');

    if (scaleType === 'log') {
      const filteredTicks = (yTicks as number[]).filter((v) => v >= minBounty && v <= maxBounty * 1.2);
      yAxisGrid.tickValues(filteredTicks);
    } else {
      yAxisGrid.ticks(6);
    }

    g.append('g')
      .attr('class', 'grid-lines')
      .call(yAxisGrid)
      .selectAll('line')
      .attr('stroke', '#292524')
      .attr('stroke-opacity', 0.6)
      .attr('stroke-dasharray', '3 3');

    // Benchmark Threshold Reference Lines
    if (showBenchmarkLines) {
      const benchmarks = [
        { value: 100000000, label: 'Supernova (฿100M)', color: '#38bdf8' },
        { value: 500000000, label: 'Warlord / Elite (฿500M)', color: '#a855f7' },
        { value: 1000000000, label: '1st Commander / Calamity (฿1B)', color: '#ef4444' },
        { value: 3000000000, label: 'Emperor of the Sea (฿3B)', color: '#eab308' },
      ];

      benchmarks.forEach((b) => {
        if (b.value >= minBounty && b.value <= maxBounty * 1.2) {
          const yPos = yScale(b.value);
          g.append('line')
            .attr('x1', 0)
            .attr('x2', innerWidth)
            .attr('y1', yPos)
            .attr('y2', yPos)
            .attr('stroke', b.color)
            .attr('stroke-width', 1)
            .attr('stroke-opacity', 0.35)
            .attr('stroke-dasharray', '4 4');

          g.append('text')
            .attr('x', innerWidth - 6)
            .attr('y', yPos - 4)
            .attr('text-anchor', 'end')
            .attr('fill', b.color)
            .attr('font-size', '9px')
            .attr('font-family', 'monospace')
            .attr('opacity', 0.8)
            .text(b.label);
        }
      });
    }

    // Line and Area Generators
    const areaGenerator = d3
      .area<BountyMilestone>()
      .x((d) => xScale(d.arc) || 0)
      .y0(innerHeight)
      .y1((d) => yScale(Math.max(minBounty, d.bounty)))
      .curve(d3.curveMonotoneX);

    const lineGenerator = d3
      .line<BountyMilestone>()
      .x((d) => xScale(d.arc) || 0)
      .y((d) => yScale(Math.max(minBounty, d.bounty)))
      .curve(d3.curveMonotoneX);

    // Render Comparison Pirate if active
    if (comparisonPirate) {
      const compData = comparisonPirate.milestones.filter((m) => allArcs.includes(m.arc));

      // Comparison Area
      g.append('path')
        .datum(compData)
        .attr('fill', 'url(#compAreaGrad)')
        .attr('d', areaGenerator);

      // Comparison Line
      g.append('path')
        .datum(compData)
        .attr('fill', 'none')
        .attr('stroke', '#06b6d4')
        .attr('stroke-width', 2.5)
        .attr('stroke-dasharray', '6 3')
        .attr('d', lineGenerator);

      // Comparison Points
      g.selectAll('.comp-circle')
        .data(compData)
        .enter()
        .append('circle')
        .attr('cx', (d) => xScale(d.arc) || 0)
        .attr('cy', (d) => yScale(Math.max(minBounty, d.bounty)))
        .attr('r', 4.5)
        .attr('fill', '#06b6d4')
        .attr('stroke', '#083344')
        .attr('stroke-width', 2);
    }

    // Primary Area Path
    g.append('path')
      .datum(primaryData)
      .attr('fill', 'url(#bountyAreaGrad)')
      .attr('d', areaGenerator);

    // Primary Glow Line Behind
    g.append('path')
      .datum(primaryData)
      .attr('fill', 'none')
      .attr('stroke', '#f59e0b')
      .attr('stroke-width', 6)
      .attr('stroke-opacity', 0.3)
      .attr('filter', 'url(#glow)')
      .attr('d', lineGenerator);

    // Primary Animated Line Path
    const path = g
      .append('path')
      .datum(primaryData)
      .attr('fill', 'none')
      .attr('stroke', '#f59e0b')
      .attr('stroke-width', 3.5)
      .attr('d', lineGenerator);

    // Animate Line Path Entry
    const totalLength = path.node()?.getTotalLength() || 0;
    path
      .attr('stroke-dasharray', `${totalLength} ${totalLength}`)
      .attr('stroke-dashoffset', totalLength)
      .transition()
      .duration(900)
      .ease(d3.easeCubicOut)
      .attr('stroke-dashoffset', 0);

    // Interactive Data Nodes (Circles) for Primary Pirate
    const pointsGroup = g.append('g').attr('class', 'points-group');

    primaryData.forEach((d, idx) => {
      const cx = xScale(d.arc) || 0;
      const cy = yScale(Math.max(minBounty, d.bounty));
      const isSelected = activeMilestoneIdx === idx;

      // Outer pulse ring if selected
      if (isSelected) {
        pointsGroup
          .append('circle')
          .attr('cx', cx)
          .attr('cy', cy)
          .attr('r', 12)
          .attr('fill', 'none')
          .attr('stroke', '#f59e0b')
          .attr('stroke-width', 1.5)
          .attr('stroke-opacity', 0.6)
          .attr('class', 'animate-ping origin-center');
      }

      // Point Circle
      const point = pointsGroup
        .append('circle')
        .attr('cx', cx)
        .attr('cy', cy)
        .attr('r', isSelected ? 7 : 5)
        .attr('fill', isSelected ? '#ffffff' : '#f59e0b')
        .attr('stroke', '#78350f')
        .attr('stroke-width', 2.5)
        .style('cursor', 'pointer')
        .on('mouseenter', (event) => {
          const rect = container.getBoundingClientRect();
          setHoveredMilestone({
            milestone: d,
            pirateName: primaryPirate.name,
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
          });
        })
        .on('mouseleave', () => {
          setHoveredMilestone(null);
        })
        .on('click', () => {
          setActiveMilestoneIdx(idx);
        });

      // Label with Bounty Value directly above point
      pointsGroup
        .append('text')
        .attr('x', cx)
        .attr('y', cy - 12)
        .attr('text-anchor', 'middle')
        .attr('fill', isSelected ? '#fde047' : '#f59e0b')
        .attr('font-size', width < 600 ? '9px' : '10px')
        .attr('font-weight', 'bold')
        .attr('font-family', 'monospace')
        .attr('filter', 'drop-shadow(0px 1px 2px rgba(0,0,0,0.9))')
        .text(
          d.bounty >= 1000000000
            ? `฿${(d.bounty / 1000000000).toFixed(1).replace('.0', '')}B`
            : d.bounty >= 1000000
            ? `฿${Math.round(d.bounty / 1000000)}M`
            : `฿${d.bounty}`
        );
    });

    // X-Axis (Arc Names)
    const xAxis = d3.axisBottom(xScale).tickSize(8);
    const xAxisGroup = g
      .append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis);

    xAxisGroup.select('.domain').attr('stroke', '#44403c');
    xAxisGroup.selectAll('.tick line').attr('stroke', '#44403c');
    xAxisGroup
      .selectAll('.tick text')
      .attr('fill', '#a8a29e')
      .attr('font-size', width < 640 ? '9px' : '11px')
      .attr('font-family', 'serif')
      .attr('font-weight', '600')
      .attr('transform', 'rotate(-18)')
      .attr('text-anchor', 'end')
      .attr('dx', '-0.5em')
      .attr('dy', '0.6em');

    // Y-Axis (Berry Values)
    const formatBerryAxis = (d: any) => {
      const val = Number(d);
      if (val >= 1000000000) return `฿${val / 1000000000}B`;
      if (val >= 1000000) return `฿${val / 1000000}M`;
      if (val === 0) return '฿0';
      return `฿${val}`;
    };

    const yAxis = d3
      .axisLeft(yScale as any)
      .tickFormat(formatBerryAxis as any);

    if (scaleType === 'log') {
      const filteredTicks = (yTicks as number[]).filter((v) => v >= minBounty && v <= maxBounty * 1.25);
      yAxis.tickValues(filteredTicks);
    } else {
      yAxis.ticks(6);
    }

    const yAxisGroup = g.append('g').call(yAxis);
    yAxisGroup.select('.domain').attr('stroke', '#44403c');
    yAxisGroup.selectAll('.tick line').attr('stroke', '#44403c');
    yAxisGroup
      .selectAll('.tick text')
      .attr('fill', '#e7e5e4')
      .attr('font-size', '10px')
      .attr('font-family', 'monospace')
      .attr('font-weight', 'bold');

    // Axis Titles
    svg
      .append('text')
      .attr('x', margin.left)
      .attr('y', 20)
      .attr('fill', '#f59e0b')
      .attr('font-size', '11px')
      .attr('font-family', 'monospace')
      .attr('font-weight', 'bold')
      .text('BOUNTY VALUE (฿ BERRIES)');

    svg
      .append('text')
      .attr('x', width - margin.right)
      .attr('y', height - 10)
      .attr('text-anchor', 'end')
      .attr('fill', '#a8a29e')
      .attr('font-size', '10px')
      .attr('font-family', 'monospace')
      .text('CHRONOLOGICAL MANGA SAGA ARCS →');
  }, [primaryPirate, comparisonPirate, scaleType, showBenchmarkLines, activeMilestoneIdx]);

  const activeMilestone = primaryPirate.milestones[activeMilestoneIdx] || primaryPirate.milestones[0];

  // Calculate increase compared to previous milestone
  const prevMilestone = activeMilestoneIdx > 0 ? primaryPirate.milestones[activeMilestoneIdx - 1] : null;
  const increaseAmount = prevMilestone ? activeMilestone.bounty - prevMilestone.bounty : 0;
  const increasePercent = prevMilestone && prevMilestone.bounty > 0
    ? Math.round((increaseAmount / prevMilestone.bounty) * 100)
    : 0;

  return (
    <div className="space-y-6 animate-in fade-in select-none">
      {/* Header & Controls Toolbar */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-stone-950 via-amber-950/30 to-stone-950 border border-amber-900/50 shadow-2xl space-y-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40">
                <TrendingUp className="w-4 h-4" />
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-black text-stone-100 flex items-center gap-2">
                <span>D3.js Historical Bounty Progression</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-600/50">
                  D3 Interactive SVG
                </span>
              </h3>
            </div>
            <p className="text-xs text-stone-300 max-w-2xl leading-relaxed">
              Track how the World Government re-evaluated {primaryPirate.name}’s threat tier following major battles,
              kingdom liberations, and Yonko clashes across manga arcs.
            </p>
          </div>

          {/* Quick Controls: Scale Switcher & Benchmark Toggle */}
          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Scale Type */}
            <div className="flex items-center gap-1 bg-stone-900/90 p-1 rounded-xl border border-stone-800 text-xs">
              <span className="text-[10px] font-mono text-stone-400 px-1.5 hidden sm:inline">Scale:</span>
              <button
                type="button"
                onClick={() => setScaleType('log')}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition ${
                  scaleType === 'log'
                    ? 'bg-amber-500 text-stone-950 shadow'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
                title="Logarithmic scale reveals early rookie arc increases clearly"
              >
                Logarithmic (Recommended)
              </button>
              <button
                type="button"
                onClick={() => setScaleType('linear')}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition ${
                  scaleType === 'linear'
                    ? 'bg-amber-500 text-stone-950 shadow'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
                title="Linear scale emphasizes the massive Wano & Yonko exponential jump"
              >
                Linear
              </button>
            </div>

            {/* Benchmark Toggle */}
            <button
              type="button"
              onClick={() => setShowBenchmarkLines(!showBenchmarkLines)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-mono transition flex items-center gap-1.5 ${
                showBenchmarkLines
                  ? 'bg-amber-950/60 text-amber-300 border-amber-700/60'
                  : 'bg-stone-900 text-stone-400 border-stone-800'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              <span>{showBenchmarkLines ? 'Benchmarks On' : 'Benchmarks Off'}</span>
            </button>
          </div>
        </div>

        {/* Pirate Quick Selector Bar */}
        <div className="pt-2 border-t border-stone-800/80 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
          <span className="text-[10px] font-mono uppercase text-stone-500 flex-shrink-0 flex items-center gap-1">
            <Skull className="w-3 h-3" />
            <span>Select Pirate:</span>
          </span>
          {Object.keys(PIRATE_BOUNTY_HISTORIES)
            .filter((key) => key !== 'eneru')
            .map((key) => {
              const p = PIRATE_BOUNTY_HISTORIES[key];
              const isSelected = selectedPirateId === key || (key === 'enel' && selectedPirateId === 'eneru');
              const icon =
                key === 'luffy' ? '👑' :
                key === 'zoro' ? '⚔️' :
                key === 'sanji' ? '🍖' :
                key === 'shanks' ? '⚡' :
                key === 'foxy' ? '🦊' :
                key === 'yurikah' ? '🌷' :
                key === 'enel' ? '⚡' :
                key === 'bartolomeo' ? '🛡️' :
                key === 'cavendish' ? '🌹' :
                key === 'bellamy' ? '🌀' :
                key === 'caribou' ? '🐊' :
                '🏴‍☠️';

              const displayName =
                key === 'enel' ? 'Enel (Eneru)' :
                key === 'foxy' ? 'Foxy' :
                key === 'yurikah' ? 'Yurikah' :
                p.name.split(' ')[0];

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setSelectedPirateId(key);
                    if (onSelectPirate) onSelectPirate(key);
                  }}
                  className={`px-3 py-1.5 rounded-xl font-mono text-xs whitespace-nowrap transition flex items-center gap-1.5 border ${
                    isSelected
                      ? 'bg-amber-500 text-stone-950 font-bold border-amber-300 shadow-lg shadow-amber-950/60'
                      : 'bg-stone-900/80 text-stone-300 hover:text-white border-stone-800 hover:bg-stone-800'
                  }`}
                >
                  <span>{icon}</span>
                  <span>{displayName}</span>
                </button>
              );
            })}

          {/* Compare Against Dropdown */}
          <div className="ml-auto flex items-center gap-1.5 pl-2 border-l border-stone-800 flex-shrink-0">
            <span className="text-[10px] font-mono text-cyan-400">Compare With:</span>
            <select
              value={comparisonPirateId || ''}
              onChange={(e) => setComparisonPirateId(e.target.value || null)}
              className="px-2 py-1 rounded-lg bg-stone-950 border border-stone-700 text-cyan-300 font-mono text-xs outline-none"
            >
              <option value="">(None)</option>
              {Object.keys(PIRATE_BOUNTY_HISTORIES)
                .filter((k) => k !== selectedPirateId)
                .map((k) => (
                  <option key={k} value={k}>
                    vs. {PIRATE_BOUNTY_HISTORIES[k].name}
                  </option>
                ))}
            </select>
          </div>
        </div>
      </div>

      {/* Primary Chart Viewport Container */}
      <div className="relative rounded-3xl bg-stone-950/90 border border-stone-800 shadow-2xl p-4 sm:p-6 overflow-hidden">
        {/* Pirate Identity Banner inside chart */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-stone-800/80 pb-3 mb-2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-amber-500/50 shadow-md bg-stone-900 flex-shrink-0">
              <img
                src={primaryPirate.photoUrl}
                alt={primaryPirate.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-serif font-black text-lg text-white">
                  {primaryPirate.name}
                </h4>
                <span className="text-xs font-mono text-amber-400 font-bold px-2 py-0.5 rounded bg-amber-950 border border-amber-600/40">
                  {primaryPirate.milestones[primaryPirate.milestones.length - 1].bountyFormatted}
                </span>
              </div>
              <p className="text-xs text-stone-400 font-mono">
                {primaryPirate.epithet} • {primaryPirate.growthMultiplier}
              </p>
            </div>
          </div>

          {comparisonPirate && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-950/40 border border-cyan-800/60 text-xs font-mono text-cyan-300">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
              <span>Comparing vs. {comparisonPirate.name} ({comparisonPirate.milestones[comparisonPirate.milestones.length - 1].bountyFormatted})</span>
            </div>
          )}
        </div>

        {/* D3 SVG Canvas Area */}
        <div ref={containerRef} className="w-full overflow-x-auto relative">
          <svg ref={svgRef} className="w-full h-auto block" />

          {/* D3 Dynamic Hover Tooltip */}
          {hoveredMilestone && (
            <div
              className="absolute pointer-events-none z-50 p-3 rounded-2xl bg-stone-950/95 backdrop-blur-md border border-amber-500/70 shadow-2xl text-stone-200 text-xs space-y-1 max-w-xs transition-all duration-75 animate-in fade-in"
              style={{
                left: `${Math.min(hoveredMilestone.x + 15, (containerRef.current?.clientWidth || 700) - 220)}px`,
                top: `${Math.max(10, hoveredMilestone.y - 80)}px`,
              }}
            >
              <div className="flex items-center justify-between gap-2 border-b border-stone-800 pb-1">
                <span className="font-serif font-bold text-amber-300">
                  {hoveredMilestone.milestone.arc}
                </span>
                <span className="text-[10px] font-mono text-stone-400">
                  Ep. {hoveredMilestone.milestone.episode}
                </span>
              </div>
              <div className="font-mono font-black text-sm text-amber-400">
                {hoveredMilestone.milestone.bountyFormatted}
              </div>
              <p className="text-[11px] text-stone-300 leading-tight">
                {hoveredMilestone.milestone.title}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Arc Milestone Inspector & Marine Intelligence Briefing */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Milestone Steps Timeline (Left 5 Cols) */}
        <div className="lg:col-span-5 bg-stone-900/80 border border-stone-800 rounded-3xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-stone-800 pb-2.5">
            <span className="text-xs font-mono font-bold uppercase text-amber-400 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>Bounty Milestones Timeline ({primaryPirate.milestones.length})</span>
            </span>
            <span className="text-[10px] font-mono text-stone-500">
              Click to inspect
            </span>
          </div>

          <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-stone-700">
            {primaryPirate.milestones.map((m, idx) => {
              const isActive = activeMilestoneIdx === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveMilestoneIdx(idx)}
                  className={`p-3 rounded-2xl cursor-pointer transition-all border ${
                    isActive
                      ? 'bg-amber-950/50 border-amber-500/80 ring-1 ring-amber-500/40 shadow-lg'
                      : 'bg-stone-950/60 border-stone-800/80 hover:border-stone-700 hover:bg-stone-900/80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-xs text-stone-200">
                      {m.arc}
                    </span>
                    <span className="font-mono font-bold text-xs text-amber-400">
                      {m.bountyFormatted}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[10px] font-mono text-stone-400">
                    <span>{m.saga}</span>
                    <span>Ch. {m.chapter} • Ep. {m.episode}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Milestone Marine Intelligence Dossier (Right 7 Cols) */}
        <div className="lg:col-span-7 bg-stone-900/80 border border-stone-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-stone-800 pb-3">
            <div>
              <span className="text-[10px] uppercase font-mono font-bold text-amber-400 tracking-wider">
                Marine Headquarters Intelligence Dispatch • {activeMilestone.saga}
              </span>
              <h4 className="font-serif font-black text-xl text-white mt-0.5">
                {activeMilestone.title}
              </h4>
            </div>

            <div className="text-right">
              <span className="text-xl font-mono font-black text-amber-400 block">
                {activeMilestone.bountyFormatted}
              </span>
              {prevMilestone && (
                <span className="text-[11px] font-mono text-emerald-400 font-bold flex items-center gap-0.5 justify-end">
                  <ArrowUpRight className="w-3 h-3" />
                  <span>+{increasePercent}% (+฿{(increaseAmount / 1000000).toLocaleString()}M)</span>
                </span>
              )}
            </div>
          </div>

          {/* Key Incident & World Government Justification */}
          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-stone-950/80 border border-stone-800 space-y-1">
              <span className="text-[10px] font-mono uppercase font-bold text-blue-400 block">
                Official Marines Bounty Issuance Reason:
              </span>
              <p className="text-stone-200 leading-relaxed">
                {activeMilestone.reason}
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-950/20 border border-amber-900/40 space-y-1">
              <span className="text-[10px] font-mono uppercase font-bold text-amber-400 block flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                <span>Canonical Historical Incident:</span>
              </span>
              <p className="text-stone-300 leading-relaxed italic">
                "{activeMilestone.keyIncident}"
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-[11px] font-mono pt-1">
              <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800">
                <span className="text-stone-500 block text-[9px] uppercase">Manga Arc Debut</span>
                <strong className="text-stone-200">Chapter {activeMilestone.chapter}</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800">
                <span className="text-stone-500 block text-[9px] uppercase">Anime Broadcast Debut</span>
                <strong className="text-stone-200">Episode {activeMilestone.episode}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
