import React, { useEffect, useRef } from 'react';

export const BlueprintBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;
    let scrollY = window.scrollY;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    // Architectural schematic elements
    interface SchematicNode {
      x: number;
      y: number;
      w: number;
      h: number;
      label: string;
      sub: string;
      connections: number[];
    }

    const nodes: SchematicNode[] = [
      { x: 0.15, y: 0.22, w: 160, h: 64, label: 'EDGE_IOT_NODE', sub: 'MQTT :: 100k/s', connections: [1, 2] },
      { x: 0.48, y: 0.18, w: 180, h: 72, label: 'CORE_BROKER', sub: 'HIGH_THROUGHPUT', connections: [2, 3] },
      { x: 0.82, y: 0.28, w: 170, h: 64, label: 'AI_REASONING_SQUAD', sub: 'GEMINI_OPENAI_V2', connections: [4] },
      { x: 0.35, y: 0.65, w: 160, h: 64, label: 'DISTRIBUTED_DB', sub: 'MULTI_TENANT_RLS', connections: [4] },
      { x: 0.72, y: 0.72, w: 190, h: 70, label: 'INDUSTRIAL_MONITOR', sub: 'LATENCY < 25ms', connections: [] },
    ];

    let angle = 0;

    const render = () => {
      // Smooth lerp mouse
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      angle += 0.002;

      const isDark = document.documentElement.classList.contains('dark');
      
      // Color Palettes
      const colors = isDark
        ? {
            bg: '#0e1117',
            gridMajor: 'rgba(56, 189, 248, 0.08)',
            gridMinor: 'rgba(56, 189, 248, 0.03)',
            strokePrimary: 'rgba(56, 189, 248, 0.32)',
            strokeSecondary: 'rgba(148, 163, 184, 0.18)',
            textPrimary: 'rgba(240, 246, 252, 0.45)',
            textAccent: 'rgba(56, 189, 248, 0.8)',
            compass: 'rgba(56, 189, 248, 0.22)',
            dimension: 'rgba(245, 158, 11, 0.45)',
          }
        : {
            bg: '#f4efe4',
            gridMajor: 'rgba(140, 110, 75, 0.12)',
            gridMinor: 'rgba(140, 110, 75, 0.04)',
            strokePrimary: 'rgba(29, 78, 216, 0.38)',
            strokeSecondary: 'rgba(80, 70, 55, 0.22)',
            textPrimary: 'rgba(45, 40, 32, 0.55)',
            textAccent: 'rgba(29, 78, 216, 0.85)',
            compass: 'rgba(29, 78, 216, 0.25)',
            dimension: 'rgba(194, 65, 12, 0.55)',
          };

      ctx.clearRect(0, 0, width, height);

      // 1. Drafting Grid (Millimeter & Centimeter divisions)
      const gridSize = 40;
      const offsetX = (mouseX * 0.02) % gridSize;
      const offsetY = ((mouseY * 0.02) - (scrollY * 0.15)) % gridSize;

      // Minor grid lines
      ctx.strokeStyle = colors.gridMinor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = offsetX; x < width; x += gridSize / 2) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = offsetY; y < height; y += gridSize / 2) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Major grid lines
      ctx.strokeStyle = colors.gridMajor;
      ctx.beginPath();
      for (let x = offsetX; x < width; x += gridSize * 2) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = offsetY; y < height; y += gridSize * 2) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Precision '+' crosshairs at intersections
      ctx.strokeStyle = colors.strokeSecondary;
      ctx.lineWidth = 1;
      for (let x = offsetX + gridSize; x < width; x += gridSize * 4) {
        for (let y = offsetY + gridSize; y < height; y += gridSize * 4) {
          ctx.beginPath();
          ctx.moveTo(x - 4, y);
          ctx.lineTo(x + 4, y);
          ctx.moveTo(x, y - 4);
          ctx.lineTo(x, y + 4);
          ctx.stroke();
        }
      }

      // 2. Drafting Compass & Protractor Geometry (Floating in background)
      const compassCenterX = width * 0.85 + Math.cos(angle * 0.5) * 15;
      const compassCenterY = height * 0.35 + Math.sin(angle * 0.5) * 15 - (scrollY * 0.1 % height);
      const compassRadius = 140;

      ctx.save();
      ctx.translate(compassCenterX, compassCenterY);
      ctx.rotate(angle);

      // Outer Protractor Circle
      ctx.strokeStyle = colors.compass;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, compassRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inner Angle Graduations
      ctx.beginPath();
      ctx.arc(0, 0, compassRadius * 0.7, 0, Math.PI * 2);
      ctx.stroke();

      // Degree tick marks
      for (let d = 0; d < 360; d += 15) {
        const rad = (d * Math.PI) / 180;
        const r1 = d % 45 === 0 ? compassRadius - 12 : compassRadius - 6;
        ctx.beginPath();
        ctx.moveTo(Math.cos(rad) * r1, Math.sin(rad) * r1);
        ctx.lineTo(Math.cos(rad) * compassRadius, Math.sin(rad) * compassRadius);
        ctx.stroke();
      }

      // Radius annotation
      ctx.fillStyle = colors.textAccent;
      ctx.font = '10px "Fira Code", monospace';
      ctx.fillText('R = 140.00mm', 15, -10);
      ctx.fillText('∠ 45° SCALE 1:50', 15, 8);
      ctx.restore();

      // 3. Architectural Systems Diagram Nodes & Pipelines
      const parallaxX = (mouseX - width / 2) * 0.03;
      const parallaxY = (mouseY - height / 2) * 0.03 - (scrollY * 0.2);

      const computedNodes = nodes.map((n) => {
        const nx = n.x * width + parallaxX;
        const ny = ((n.y * height + parallaxY) % (height * 1.5) + height * 1.5) % (height * 1.5) - height * 0.25;
        return { ...n, curX: nx, curY: ny };
      });

      // Draw Connections & Orthogonal Pipelines
      computedNodes.forEach((node) => {
        node.connections.forEach((targetIdx) => {
          const target = computedNodes[targetIdx];
          if (!target) return;

          ctx.strokeStyle = colors.strokePrimary;
          ctx.lineWidth = 1.4;
          ctx.setLineDash([6, 3]);

          const startX = node.curX + node.w;
          const startY = node.curY + node.h / 2;
          const endX = target.curX;
          const endY = target.curY + target.h / 2;
          const midX = startX + (endX - startX) * 0.5;

          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(midX, startY);
          ctx.lineTo(midX, endY);
          ctx.lineTo(endX, endY);
          ctx.stroke();
          ctx.setLineDash([]);

          // Flow Direction Arrow
          ctx.fillStyle = colors.strokePrimary;
          ctx.beginPath();
          ctx.moveTo(endX - 6, endY - 4);
          ctx.lineTo(endX, endY);
          ctx.lineTo(endX - 6, endY + 4);
          ctx.closePath();
          ctx.fill();

          // Dimension Metric on pipeline
          ctx.fillStyle = colors.dimension;
          ctx.font = '9px "Fira Code", monospace';
          ctx.fillText(`⇥ DIST_BUS: ${Math.round(Math.abs(endX - startX))}px`, midX + 6, (startY + endY) / 2);
        });
      });

      // Draw Blueprint Node Boxes
      computedNodes.forEach((node) => {
        ctx.save();
        ctx.translate(node.curX, node.curY);

        // Technical Box Border
        ctx.fillStyle = isDark ? 'rgba(15, 20, 28, 0.75)' : 'rgba(245, 240, 230, 0.75)';
        ctx.strokeStyle = colors.strokePrimary;
        ctx.lineWidth = 1.2;
        ctx.strokeRect(0, 0, node.w, node.h);
        ctx.fillRect(0, 0, node.w, node.h);

        // Corner Technical Drafting Crosses
        const cs = 4;
        ctx.strokeStyle = colors.textAccent;
        ctx.lineWidth = 1.5;
        // Top-left
        ctx.strokeRect(-cs, -cs, cs * 2, cs * 2);
        // Top-right
        ctx.strokeRect(node.w - cs, -cs, cs * 2, cs * 2);
        // Bottom-left
        ctx.strokeRect(-cs, node.h - cs, cs * 2, cs * 2);
        // Bottom-right
        ctx.strokeRect(node.w - cs, node.h - cs, cs * 2, cs * 2);

        // Header Tab
        ctx.fillStyle = colors.strokeSecondary;
        ctx.fillRect(0, 0, node.w, 18);

        // Node Title
        ctx.fillStyle = colors.textAccent;
        ctx.font = 'bold 9.5px "Fira Code", monospace';
        ctx.fillText(`▪ ${node.label}`, 6, 12);

        // Node Subtitle & Spec
        ctx.fillStyle = colors.textPrimary;
        ctx.font = '9px "Fira Code", monospace';
        ctx.fillText(node.sub, 8, 36);

        // Dimension markers
        ctx.fillStyle = colors.dimension;
        ctx.fillText(`W:${node.w} H:${node.h}`, 8, 52);

        ctx.restore();
      });

      // 4. Blueprint Drawing Border & Scale Stamp (Bottom Corner)
      ctx.save();
      ctx.strokeStyle = colors.strokeSecondary;
      ctx.lineWidth = 1;
      ctx.strokeRect(16, 16, width - 32, height - 32);

      // Bottom Right Drafting Sheet Title Block
      const stampW = 220;
      const stampH = 50;
      const stampX = width - stampW - 24;
      const stampY = height - stampH - 24;

      ctx.fillStyle = isDark ? 'rgba(15, 20, 28, 0.85)' : 'rgba(245, 240, 230, 0.85)';
      ctx.fillRect(stampX, stampY, stampW, stampH);
      ctx.strokeRect(stampX, stampY, stampW, stampH);

      ctx.fillStyle = colors.textAccent;
      ctx.font = 'bold 9.5px "Fira Code", monospace';
      ctx.fillText('PRANCHA: ARQUITETURA DE SISTEMAS', stampX + 8, stampY + 16);
      ctx.fillStyle = colors.textPrimary;
      ctx.font = '8.5px "Fira Code", monospace';
      ctx.fillText('AUTOR: DIEGO AMADOR · ROMI SQUAD', stampX + 8, stampY + 30);
      ctx.fillText('ESCALA: 1:1 · REVISÃO: 2026.08', stampX + 8, stampY + 42);

      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    const handleThemeChange = () => {
      // Trigger update
    };
    window.addEventListener('theme-changed', handleThemeChange);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('theme-changed', handleThemeChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.88 }}
      aria-hidden="true"
    />
  );
};
