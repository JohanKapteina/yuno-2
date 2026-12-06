import { geoDistance, geoGraticule10, geoMercator, geoPath } from 'd3-geo'
import { Minus, Move, Plus, RotateCcw } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import countries50m from 'world-atlas/countries-50m.json'

export interface GeoMarker {
  id: string
  label: string
  sublabel?: string
  lon: number
  lat: number
  color?: string
  pulse?: boolean
  muted?: boolean
  active?: boolean
  /** Optional preferred side; collision engine still auto-relocates if overlapping */
  labelPlacement?: 'auto' | 'top' | 'bottom' | 'left' | 'right'
}

export interface GeoRoute {
  id: string
  points: Array<[number, number]>
  color: string
  progress?: number
  dashed?: boolean
  strokeWidth?: number
}

export interface GeoCircleOverlay {
  lon: number
  lat: number
  radiusKm: number
  color: string
}

export interface RealGeoMapProps {
  center: [number, number]
  scale: number
  markers?: GeoMarker[]
  routes?: GeoRoute[]
  circleOverlay?: GeoCircleOverlay
  connectLine?: { from: [number, number]; to: [number, number]; color?: string }
  interactiveClick?: boolean
  onMapClick?: (lonLat: [number, number]) => void
  onMarkerClick?: (marker: GeoMarker) => void
  allowZoomControls?: boolean
  heightClass?: string
  caption?: string
}

const VIEW_W = 860
const VIEW_H = 500
const EARTH_RADIUS_KM = 6371
const MIN_ZOOM = 0.75
const MAX_ZOOM = 8

const worldTopology = countries50m as unknown as Topology<{ countries: GeometryCollection }>
const countriesGeoJson = feature(worldTopology, worldTopology.objects.countries)
const graticuleGeoJson = geoGraticule10()

export function haversineKm(a: [number, number], b: [number, number]): number {
  return geoDistance(a, b) * EARTH_RADIUS_KM
}

interface Box2D {
  x1: number
  y1: number
  x2: number
  y2: number
}

function boxesOverlapArea(a: Box2D, b: Box2D, pad = 0): number {
  const ox = Math.min(a.x2 + pad, b.x2 + pad) - Math.max(a.x1 - pad, b.x1 - pad)
  const oy = Math.min(a.y2 + pad, b.y2 + pad) - Math.max(a.y1 - pad, b.y1 - pad)
  if (ox <= 0 || oy <= 0) return 0
  return ox * oy
}

interface PlacedLabel {
  marker: GeoMarker
  pinX: number
  pinY: number
  /** Label pill top-left in base SVG coordinates */
  boxX: number
  boxY: number
  /** Pill width & height in unscaled (invScale=1) label coordinates */
  pillW: number
  pillH: number
  /** Leader-line attachment point on pill edge in base SVG coordinates */
  anchorX: number
  anchorY: number
  showLeader: boolean
}

export function RealGeoMap({
  center,
  scale,
  markers = [],
  routes = [],
  circleOverlay,
  connectLine,
  interactiveClick = false,
  onMapClick,
  onMarkerClick,
  allowZoomControls = true,
  heightClass = 'aspect-[16/10]',
  caption,
}: RealGeoMapProps) {
  const svgRef = useRef<SVGSVGElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)

  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)

  const centerLon = center[0]
  const centerLat = center[1]
  useEffect(() => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }, [centerLon, centerLat, scale])

  const dragRef = useRef<{
    active: boolean
    pointerId: number
    startClientX: number
    startClientY: number
    startPanX: number
    startPanY: number
    movedPx: number
  } | null>(null)

  const clampZoom = (z: number) => Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number(z.toFixed(3))))

  const zoomAtSvgPoint = useCallback((factor: number, svgX = VIEW_W / 2, svgY = VIEW_H / 2) => {
    setZoom((prevZoom) => {
      const nextZoom = clampZoom(prevZoom * factor)
      const ratio = nextZoom / prevZoom
      if (ratio === 1) return prevZoom
      setPan((prevPan) => ({
        x: svgX - (svgX - prevPan.x) * ratio,
        y: svgY - (svgY - prevPan.y) * ratio,
      }))
      return nextZoom
    })
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el || !allowZoomControls) return

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      if (!svgRef.current) return
      const rect = svgRef.current.getBoundingClientRect()
      const svgX = ((e.clientX - rect.left) / rect.width) * VIEW_W
      const svgY = ((e.clientY - rect.top) / rect.height) * VIEW_H
      const intensity = e.ctrlKey ? 0.015 : 0.0025
      const factor = Math.exp(-e.deltaY * intensity)
      zoomAtSvgPoint(factor, svgX, svgY)
    }

    el.addEventListener('wheel', handleWheel, { passive: false })
    return () => el.removeEventListener('wheel', handleWheel)
  }, [allowZoomControls, zoomAtSvgPoint])

  const baseProjection = useMemo(
    () =>
      geoMercator()
        .center([centerLon, centerLat])
        .scale(scale)
        .translate([VIEW_W / 2, VIEW_H / 2]),
    [centerLon, centerLat, scale],
  )

  const pathGenerator = useMemo(() => geoPath().projection(baseProjection), [baseProjection])

  const landPaths = useMemo(() => {
    return countriesGeoJson.features.map((feat, idx) => ({
      id: String(feat.id ?? idx),
      d: pathGenerator(feat) ?? '',
    }))
  }, [pathGenerator])

  const graticulePath = useMemo(() => pathGenerator(graticuleGeoJson) ?? '', [pathGenerator])

  const clientToBaseSvg = (clientX: number, clientY: number): [number, number] | null => {
    if (!svgRef.current) return null
    const rect = svgRef.current.getBoundingClientRect()
    const svgX = ((clientX - rect.left) / rect.width) * VIEW_W
    const svgY = ((clientY - rect.top) / rect.height) * VIEW_H
    const baseX = (svgX - pan.x) / zoom
    const baseY = (svgY - pan.y) / zoom
    return [baseX, baseY]
  }

  const handlePointerDown = (e: PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPanX: pan.x,
      startPanY: pan.y,
      movedPx: 0,
    }
    setIsDragging(false)
  }

  const handlePointerMove = (e: PointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current
    if (!drag || !drag.active || !svgRef.current) return
    const dxClient = e.clientX - drag.startClientX
    const dyClient = e.clientY - drag.startClientY
    drag.movedPx = Math.hypot(dxClient, dyClient)

    if (drag.movedPx > 4) {
      setIsDragging(true)
      const rect = svgRef.current.getBoundingClientRect()
      const dxSvg = (dxClient / rect.width) * VIEW_W
      const dySvg = (dyClient / rect.height) * VIEW_H
      setPan({
        x: drag.startPanX + dxSvg,
        y: drag.startPanY + dySvg,
      })
    }
  }

  const handlePointerUp = (e: PointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current
    dragRef.current = null
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }

    const wasClick = !drag || drag.movedPx <= 5
    setIsDragging(false)

    if (wasClick && interactiveClick && onMapClick) {
      const basePt = clientToBaseSvg(e.clientX, e.clientY)
      if (!basePt) return
      const inverted = baseProjection.invert?.(basePt)
      if (inverted) {
        onMapClick([inverted[0], inverted[1]])
      }
    }
  }

  const handleDoubleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!allowZoomControls || !svgRef.current) return
    const rect = svgRef.current.getBoundingClientRect()
    const svgX = ((e.clientX - rect.left) / rect.width) * VIEW_W
    const svgY = ((e.clientY - rect.top) / rect.height) * VIEW_H
    zoomAtSvgPoint(1.65, svgX, svgY)
  }

  const resetView = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }

  const circlePixelRadius = useMemo(() => {
    if (!circleOverlay) return 0
    const p1 = baseProjection([circleOverlay.lon, circleOverlay.lat])
    const degLatDelta = circleOverlay.radiusKm / 111.32
    const p2 = baseProjection([circleOverlay.lon, circleOverlay.lat + degLatDelta])
    if (!p1 || !p2) return 0
    return Math.hypot(p2[0] - p1[0], p2[1] - p1[1])
  }, [circleOverlay, baseProjection])

  const invScale = 1 / Math.pow(zoom, 0.85)

  /**
   * Automatic 2D collision-avoidance label placement engine:
   * Prevents overlapping city labels & prevents labels from covering other pins!
   * Recalculates smoothly at every zoom level.
   */
  const placedLabels = useMemo<PlacedLabel[]>(() => {
    const projected = markers
      .map((marker) => {
        const pt = baseProjection([marker.lon, marker.lat])
        if (!pt) return null
        return { marker, pinX: pt[0], pinY: pt[1] }
      })
      .filter((x): x is { marker: GeoMarker; pinX: number; pinY: number } => Boolean(x))

    // Sort priority: active/pulsing markers grab closest slots first, muted last
    const prioritized = [...projected].sort((a, b) => {
      const pa = (a.marker.active ? 3 : 0) + (a.marker.pulse ? 2 : 0) + (a.marker.muted ? -2 : 0)
      const pb = (b.marker.active ? 3 : 0) + (b.marker.pulse ? 2 : 0) + (b.marker.muted ? -2 : 0)
      return pb - pa
    })

    // All pin dots act as obstacles so labels never cover neighboring city pins
    const pinObstacles: Box2D[] = projected.map((p) => {
      const r = 11 * invScale
      return { x1: p.pinX - r, y1: p.pinY - r, x2: p.pinX + r, y2: p.pinY + r }
    })

    const occupiedBoxes: Box2D[] = []
    const results: PlacedLabel[] = []
    const pad = 5 * invScale

    for (const item of prioritized) {
      const { marker, pinX, pinY } = item
      const fontSize = marker.muted ? 12.5 : 14.5
      const subFontSize = 11
      const titleW = marker.label.length * (fontSize * 0.58)
      const subW = marker.sublabel ? marker.sublabel.length * (subFontSize * 0.55) : 0
      const pillW = Math.max(54, Math.ceil(Math.max(titleW, subW) + 20))
      const pillH = marker.sublabel ? 38 : 24

      const w = pillW * invScale
      const h = pillH * invScale
      const near = 14 * invScale
      const mid = 40 * invScale
      const far = 72 * invScale

      // Candidate offsets (box top-left relative to pinX, pinY)
      const baseCandidates: Array<{ x: number; y: number; dist: number; side: string }> = [
        // Ring 1 — Close
        { x: pinX + near, y: pinY - h / 2, dist: near, side: 'right' },
        { x: pinX - w - near, y: pinY - h / 2, dist: near, side: 'left' },
        { x: pinX - w / 2, y: pinY - h - near, dist: near, side: 'top' },
        { x: pinX - w / 2, y: pinY + near, dist: near, side: 'bottom' },
        { x: pinX + near, y: pinY - h - near * 0.45, dist: near * 1.15, side: 'top-right' },
        { x: pinX + near, y: pinY + near * 0.45, dist: near * 1.15, side: 'bottom-right' },
        { x: pinX - w - near, y: pinY - h - near * 0.45, dist: near * 1.15, side: 'top-left' },
        { x: pinX - w - near, y: pinY + near * 0.45, dist: near * 1.15, side: 'bottom-left' },
        // Ring 2 — Extended with leader line
        { x: pinX + mid, y: pinY - h - mid * 0.45, dist: mid, side: 'top-right' },
        { x: pinX - w - mid, y: pinY - h - mid * 0.45, dist: mid, side: 'top-left' },
        { x: pinX + mid, y: pinY + mid * 0.45, dist: mid, side: 'bottom-right' },
        { x: pinX - w - mid, y: pinY + mid * 0.45, dist: mid, side: 'bottom-left' },
        { x: pinX - w / 2, y: pinY - h - mid, dist: mid, side: 'top' },
        { x: pinX - w / 2, y: pinY + mid, dist: mid, side: 'bottom' },
        { x: pinX + mid, y: pinY - h / 2, dist: mid, side: 'right' },
        { x: pinX - w - mid, y: pinY - h / 2, dist: mid, side: 'left' },
        // Ring 3 — Far leader-line fallback for dense clusters
        { x: pinX + far, y: pinY - h - far * 0.4, dist: far, side: 'top-right' },
        { x: pinX - w - far, y: pinY - h - far * 0.4, dist: far, side: 'top-left' },
        { x: pinX + far, y: pinY + far * 0.4, dist: far, side: 'bottom-right' },
        { x: pinX - w - far, y: pinY + far * 0.4, dist: far, side: 'bottom-left' },
        { x: pinX - w / 2, y: pinY - h - far, dist: far, side: 'top' },
        { x: pinX - w / 2, y: pinY + far, dist: far, side: 'bottom' },
      ]

      // Honor optional preferred placement first if specified
      const pref = marker.labelPlacement
      const orderedCandidates =
        pref && pref !== 'auto'
          ? [...baseCandidates].sort((a, b) => {
              const aPref = a.side === pref ? 0 : 1
              const bPref = b.side === pref ? 0 : 1
              return aPref - bPref
            })
          : baseCandidates

      let best = orderedCandidates[0]
      let bestCost = Number.POSITIVE_INFINITY

      for (const cand of orderedCandidates) {
        const box: Box2D = { x1: cand.x, y1: cand.y, x2: cand.x + w, y2: cand.y + h }
        let overlapCost = 0

        for (const occ of occupiedBoxes) {
          overlapCost += boxesOverlapArea(box, occ, pad) * 10
        }
        for (const pinBox of pinObstacles) {
          overlapCost += boxesOverlapArea(box, pinBox, 2 * invScale) * 16
        }

        // Penalize spilling outside viewport at zoom = 1
        let edgePenalty = 0
        if (zoom <= 1.05) {
          if (box.x1 < 10) edgePenalty += (10 - box.x1) * 50
          if (box.x2 > VIEW_W - 10) edgePenalty += (box.x2 - (VIEW_W - 10)) * 50
          if (box.y1 < 10) edgePenalty += (10 - box.y1) * 50
          if (box.y2 > VIEW_H - 42) edgePenalty += (box.y2 - (VIEW_H - 42)) * 50
        }

        const totalCost = overlapCost + edgePenalty + cand.dist * 0.35
        if (totalCost < bestCost) {
          bestCost = totalCost
          best = cand
          if (overlapCost === 0 && edgePenalty === 0 && cand.dist <= near * 1.2) {
            break
          }
        }
      }

      const finalBox: Box2D = { x1: best.x, y1: best.y, x2: best.x + w, y2: best.y + h }
      occupiedBoxes.push(finalBox)

      // Nearest point on pill bounding box to pin for crisp leader line
      const anchorX = Math.max(finalBox.x1, Math.min(pinX, finalBox.x2))
      const anchorY = Math.max(finalBox.y1, Math.min(pinY, finalBox.y2))
      const leaderDist = Math.hypot(anchorX - pinX, anchorY - pinY)

      results.push({
        marker,
        pinX,
        pinY,
        boxX: best.x,
        boxY: best.y,
        pillW,
        pillH,
        anchorX,
        anchorY,
        showLeader: leaderDist > 16 * invScale,
      })
    }

    return results
  }, [markers, baseProjection, invScale, zoom])

  return (
    <div className="overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-[0_8px_28px_-14px_rgba(0,0,0,0.08)]">
      <div ref={containerRef} className={`relative w-full touch-none ${heightClass}`}>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onDoubleClick={handleDoubleClick}
          className={`h-full w-full select-none ${
            isDragging
              ? 'cursor-grabbing'
              : interactiveClick
                ? 'cursor-crosshair'
                : 'cursor-grab'
          }`}
          role="img"
          aria-label={caption ?? 'Interaktive geografische Karte auf Basis von World-Atlas TopoJSON'}
        >
          <defs>
            <linearGradient id="appleOceanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#DCEBFB" />
              <stop offset="100%" stopColor="#CEE3F8" />
            </linearGradient>
            <filter id="mapLabelShadow" x="-15%" y="-20%" width="130%" height="150%">
              <feDropShadow dx="0" dy="1.5" stdDeviation="2" floodColor="#0F172A" floodOpacity="0.12" />
            </filter>
          </defs>

          <rect x={0} y={0} width={VIEW_W} height={VIEW_H} fill="url(#appleOceanGrad)" />

          {/* Transformed Map Layer */}
          <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
            <path
              d={graticulePath}
              fill="none"
              stroke="rgba(15, 23, 42, 0.06)"
              strokeWidth={0.75 * invScale}
            />

            <g>
              {landPaths.map((country) => (
                <path
                  key={country.id}
                  d={country.d}
                  fill="#F9FAFB"
                  stroke="#C3CEDB"
                  strokeWidth={0.85 * invScale}
                  className="transition-colors duration-200 hover:fill-[#F1F5F9]"
                />
              ))}
            </g>

            {circleOverlay && (() => {
              const pt = baseProjection([circleOverlay.lon, circleOverlay.lat])
              if (!pt) return null
              return (
                <circle
                  cx={pt[0]}
                  cy={pt[1]}
                  r={circlePixelRadius}
                  fill={`${circleOverlay.color}20`}
                  stroke={circleOverlay.color}
                  strokeWidth={2 * invScale}
                  strokeDasharray={`${6 * invScale} ${4 * invScale}`}
                />
              )
            })()}

            {routes.map((route) => {
              const d = pathGenerator({
                type: 'LineString' as const,
                coordinates: route.points,
              })
              if (!d) return null
              const progress = Math.max(0, Math.min(1, route.progress ?? 1))
              return (
                <g key={route.id}>
                  <path
                    d={d}
                    fill="none"
                    stroke={route.color}
                    strokeOpacity={0.22}
                    strokeWidth={((route.strokeWidth ?? 3) + 1.2) * invScale}
                    strokeDasharray={`${4 * invScale} ${6 * invScale}`}
                    strokeLinecap="round"
                  />
                  <path
                    d={d}
                    pathLength={100}
                    fill="none"
                    stroke={route.color}
                    strokeWidth={(route.strokeWidth ?? 3.2) * invScale}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={route.dashed ? '6 5' : '100'}
                    strokeDashoffset={route.dashed ? 0 : 100 - progress * 100}
                    style={{ transition: 'stroke-dashoffset 550ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                  />
                </g>
              )
            })}

            {connectLine && (() => {
              const d = pathGenerator({
                type: 'LineString',
                coordinates: [connectLine.from, connectLine.to],
              })
              if (!d) return null
              return (
                <path
                  d={d}
                  fill="none"
                  stroke={connectLine.color ?? '#0071E3'}
                  strokeWidth={2.4 * invScale}
                  strokeDasharray={`${5 * invScale} ${4 * invScale}`}
                />
              )
            })()}

            {/* Layer 1: Leader lines (underneath pins & labels) */}
            {placedLabels.map((pl) => {
              if (!pl.showLeader) return null
              const color = pl.marker.muted ? '#86868B' : (pl.marker.color ?? '#0071E3')
              return (
                <line
                  key={`leader-${pl.marker.id}`}
                  x1={pl.pinX}
                  y1={pl.pinY}
                  x2={pl.anchorX}
                  y2={pl.anchorY}
                  stroke={color}
                  strokeWidth={1.6 * invScale}
                  strokeOpacity={0.7}
                  strokeDasharray={`${3 * invScale} ${2.5 * invScale}`}
                />
              )
            })}

            {/* Layer 2: Map Pins */}
            {placedLabels.map((pl) => {
              const m = pl.marker
              const color = m.color ?? '#0071E3'
              return (
                <g
                  key={`pin-${m.id}`}
                  transform={`translate(${pl.pinX}, ${pl.pinY}) scale(${invScale})`}
                  onClick={(e) => {
                    if (onMarkerClick) {
                      e.stopPropagation()
                      onMarkerClick(m)
                    }
                  }}
                  className={onMarkerClick ? 'cursor-pointer' : undefined}
                >
                  {m.pulse && (
                    <circle r={16} fill={color} opacity={0.24}>
                      <animate attributeName="r" from="8" to="24" dur="2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.45" to="0" dur="2s" repeatCount="indefinite" />
                    </circle>
                  )}
                  <circle
                    r={m.active ? 8.5 : m.muted ? 5 : 7}
                    fill={m.muted ? '#86868B' : color}
                    stroke="#FFFFFF"
                    strokeWidth={2.8}
                  />
                </g>
              )
            })}

            {/* Layer 3: Collision-Free Frosted Label Pills (always rendered cleanly on top) */}
            {placedLabels.map((pl) => {
              const m = pl.marker
              const color = m.muted ? '#86868B' : (m.color ?? '#0071E3')
              return (
                <g
                  key={`label-${m.id}`}
                  transform={`translate(${pl.boxX}, ${pl.boxY}) scale(${invScale})`}
                  onClick={(e) => {
                    if (onMarkerClick) {
                      e.stopPropagation()
                      onMarkerClick(m)
                    }
                  }}
                  className={onMarkerClick ? 'cursor-pointer' : undefined}
                  opacity={m.muted ? 0.88 : 1}
                >
                  <rect
                    x={0}
                    y={0}
                    width={pl.pillW}
                    height={pl.pillH}
                    rx={8}
                    fill={m.active ? '#FFFFFF' : 'rgba(255,255,255,0.94)'}
                    stroke={m.active ? color : 'rgba(15,23,42,0.14)'}
                    strokeWidth={m.active ? 1.8 : 1}
                    filter="url(#mapLabelShadow)"
                  />
                  <rect
                    x={0}
                    y={4}
                    width={3.5}
                    height={pl.pillH - 8}
                    rx={1.75}
                    fill={color}
                  />
                  <text
                    x={10}
                    y={m.sublabel ? 15.5 : 16}
                    className="fill-[#1D1D1F] font-extrabold"
                    fontSize={m.muted ? 12 : 13.5}
                  >
                    {m.label}
                  </text>
                  {m.sublabel && (
                    <text
                      x={10}
                      y={30.5}
                      className="fill-[#515154] font-bold"
                      fontSize={10.5}
                    >
                      {m.sublabel}
                    </text>
                  )}
                </g>
              )
            })}
          </g>
        </svg>

        {/* Upgraded Apple-style Zoom & Pan Controls */}
        {allowZoomControls && (
          <div className="absolute right-3 bottom-3 flex items-center gap-1 rounded-2xl border border-black/10 bg-white/90 p-1 shadow-sm backdrop-blur-md">
            <span className="px-2 font-mono text-[11px] font-bold text-[#515154] tabular-nums">
              {zoom.toFixed(1)}×
            </span>
            <button
              type="button"
              onClick={() => zoomAtSvgPoint(1.5)}
              disabled={zoom >= MAX_ZOOM}
              className="flex h-7 w-7 items-center justify-center rounded-xl text-[#1D1D1F] transition hover:bg-black/5 disabled:opacity-30"
              title="Hineinzoomen"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => zoomAtSvgPoint(1 / 1.5)}
              disabled={zoom <= MIN_ZOOM}
              className="flex h-7 w-7 items-center justify-center rounded-xl text-[#1D1D1F] transition hover:bg-black/5 disabled:opacity-30"
              title="Herauszoomen"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            {(zoom !== 1 || pan.x !== 0 || pan.y !== 0) && (
              <button
                type="button"
                onClick={resetView}
                className="flex h-7 w-7 items-center justify-center rounded-xl text-[#0071E3] transition hover:bg-[#E8F2FC]"
                title="Ansicht zurücksetzen"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}

        <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-white/85 px-2.5 py-1 text-[10px] font-semibold text-[#515154] backdrop-blur-sm">
          <Move className="h-3 w-3 text-[#0071E3]" />
          <span>Ziehen · Scrollen/Pinch zum Zoomen</span>
        </div>
      </div>

      {caption && (
        <div className="border-t border-black/[0.06] bg-[#FAFAFC] px-4 py-2.5 text-xs font-medium text-[#515154]">
          {caption}
        </div>
      )}
    </div>
  )
}
