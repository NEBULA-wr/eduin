
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Vector } from '../types';

interface VectorCanvasProps {
  vectors: Vector[];
  width?: number;
  height?: number;
}

const VectorCanvas: React.FC<VectorCanvasProps> = ({ vectors, width = 600, height = 400 }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const margin = { top: 20, right: 20, bottom: 20, left: 20 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const xExtent = 10;
    const yExtent = 10;

    const xScale = d3.scaleLinear().domain([-xExtent, xExtent]).range([0, innerWidth]);
    const yScale = d3.scaleLinear().domain([-yExtent, yExtent]).range([innerHeight, 0]);

    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Draw Grid
    const xTicks = d3.range(-xExtent, xExtent + 1, 1);
    const yTicks = d3.range(-yExtent, yExtent + 1, 1);

    g.selectAll('.x-grid')
      .data(xTicks)
      .enter().append('line')
      .attr('x1', d => xScale(d))
      .attr('x2', d => xScale(d))
      .attr('y1', 0)
      .attr('y2', innerHeight)
      .attr('stroke', '#334155')
      .attr('stroke-width', d => d === 0 ? 2 : 0.5);

    g.selectAll('.y-grid')
      .data(yTicks)
      .enter().append('line')
      .attr('y1', d => yScale(d))
      .attr('y2', d => yScale(d))
      .attr('x1', 0)
      .attr('x2', innerWidth)
      .attr('stroke', '#334155')
      .attr('stroke-width', d => d === 0 ? 2 : 0.5);

    // Arrow marker
    svg.append('defs').selectAll('marker')
      .data(vectors)
      .enter().append('marker')
      .attr('id', d => `arrow-${d.id}`)
      .attr('viewBox', '0 -5 10 10')
      .attr('refX', 8)
      .attr('refY', 0)
      .attr('markerWidth', 6)
      .attr('markerHeight', 6)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-5L10,0L0,5')
      .attr('fill', d => d.color);

    // Draw Vectors
    vectors.forEach(v => {
      const x1 = xScale(v.originX);
      const y1 = yScale(v.originY);
      const x2 = xScale(v.originX + v.x);
      const y2 = yScale(v.originY + v.y);

      // Shadow line
      g.append('line')
        .attr('x1', x1)
        .attr('y1', y1)
        .attr('x2', x2)
        .attr('y2', y2)
        .attr('stroke', v.color)
        .attr('stroke-width', 4)
        .attr('opacity', 0.2)
        .attr('stroke-linecap', 'round');

      // Main line
      g.append('line')
        .attr('x1', x1)
        .attr('y1', y1)
        .attr('x2', x2)
        .attr('y2', y2)
        .attr('stroke', v.color)
        .attr('stroke-width', 2)
        .attr('marker-end', `url(#arrow-${v.id})`)
        .attr('stroke-linecap', 'round');

      // Label
      g.append('text')
        .attr('x', (x1 + x2) / 2)
        .attr('y', (y1 + y2) / 2 - 15)
        .attr('fill', v.color)
        .attr('font-size', '14px')
        .attr('font-weight', 'bold')
        .attr('class', 'mono')
        .text(`${v.label}(${v.x}, ${v.y})`);
      
      // Origin Dot
      g.append('circle')
        .attr('cx', x1)
        .attr('cy', y1)
        .attr('r', 3)
        .attr('fill', v.color);
    });

  }, [vectors, width, height]);

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-4 shadow-2xl relative overflow-hidden group">
      <div className="absolute top-2 right-4 text-[10px] text-slate-500 mono uppercase tracking-widest">Cartesian Plane v1.0</div>
      <svg ref={svgRef} width={width} height={height} className="max-w-full h-auto" />
    </div>
  );
};

export default VectorCanvas;
