/**
 * The footer's wordmark, drawn as a CAD wireframe.
 *
 * "Ship." is set in SF Pro and rendered as an outline with a
 * 45-degree hatch inside the letterforms, standing on a modular grid of type
 * cells with anchor nodes on every vertex. Every measurement below is taken
 * from the real font outlines, so the bounding boxes and the nodes land
 * exactly on the glyphs rather than near them.
 *
 * The drawing is a single inline SVG with a fixed viewBox: it scales from the
 * viewport edge to edge without redrawing itself, and the hairline strokes
 * stay hairline at any size.
 */

/** Font units to sheet units: the sheet sets the type at 300 units on a
 *  1000-units-per-em face. */
const EM = 0.3

/** IBM Plex Mono is monospaced, so every glyph advances 600/1000 em. */
const ADVANCE = 600 * EM

/** Extra space between the cells, which tracks the word out to the sheet. */
const TRACK = 60

const CELL = ADVANCE + TRACK
const CELL_LEFT = 80
const CELL_COUNT = 5

const SHEET_W = CELL_LEFT * 2 + CELL * CELL_COUNT
const SHEET_H = 400

/** The baseline every glyph sits on. */
const BASELINE = 280

/** Font metrics, in font units. */
const CAP = 698
const X_HEIGHT = 516
const ASCENDER = 750
const DESCENDER = 200

/** Horizontal guides: the cap line, the x-height line and the baseline. */
const CAP_Y = BASELINE - CAP * EM
const XH_Y = BASELINE - X_HEIGHT * EM

/** The type cell runs from the tallest ascender to the deepest descender. */
const CELL_TOP = BASELINE - ASCENDER * EM
const CELL_BOTTOM = BASELINE + DESCENDER * EM

/** The ink of each glyph, as [xMin, yMin, xMax, yMax] in font units, measured
 *  from the baseline. A glyph that draws in two pieces (the tittle of the i)
 *  carries a box for each. */
const GLYPHS: { char: string; ink: [number, number, number, number][] }[] = [
  { char: 'S', ink: [[35, -12, 552, 710]] },
  { char: 'h', ink: [[75, 0, 530, 740]] },
  { char: 'i', ink: [[98, 0, 554, 516], [250, 596, 414, 750]] },
  { char: 'p', ink: [[69, -200, 555, 528]] },
  { char: '.', ink: [[204, -11, 396, 171]] },
]

type Box = { x0: number; y0: number; x1: number; y1: number }
type Pt = [number, number]

/** The nodes on a box: its four corners, plus the two points where the
 *  baseline cuts across it. */
function nodes(box: Box): Pt[] {
  const corners: Pt[] = [
    [box.x0, box.y0],
    [box.x1, box.y0],
    [box.x0, box.y1],
    [box.x1, box.y1],
  ]

  if (box.y0 < BASELINE && box.y1 > BASELINE) {
    corners.push([box.x0, BASELINE], [box.x1, BASELINE])
  }

  return corners
}

/** An architectural tick: a short 45-degree stroke across a dimension line,
 *  the way a drawing marks a dimension point. */
function Tick({ x, y }: { x: number; y: number }) {
  return (
    <line
      className="wordmark__dim"
      x1={x - 5}
      y1={y + 5}
      x2={x + 5}
      y2={y - 5}
      vectorEffect="non-scaling-stroke"
    />
  )
}

export function FooterWordmark() {
  const sheetRight = CELL_LEFT + CELL * CELL_COUNT

  return (
    <div className="footer__wordmark">
      {/* The wordmark is decoration; the words themselves are for the
          screen reader, which gets them from the span below. */}
      <span className="sr-only">Ship.</span>

      <svg
        className="wordmark"
        viewBox={`0 -80 ${SHEET_W} ${SHEET_H}`}
        width={SHEET_W}
        height={SHEET_H}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          {/* The hatching: a 45-degree hatch, tiled corner to corner so the
              lines meet without a seam. */}
          <pattern
            id="wordmark-hatch"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="16"
              x2="16"
              y2="0"
              style={{ stroke: 'var(--wm-hatch)' }}
              strokeWidth="1.25"
            />
          </pattern>

          {/* The drawing grid: a fine 20-unit grid under a coarse 80-unit
              one, both barely there. */}
          <pattern
            id="wordmark-grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path d="M20 0H0V20" fill="none" style={{ stroke: 'var(--wm-grid)' }} strokeWidth="1" />
          </pattern>

          <pattern
            id="wordmark-grid-major"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path d="M80 0H0V80" fill="none" style={{ stroke: 'var(--wm-grid-major)' }} strokeWidth="1" />
          </pattern>
        </defs>

        {/* The sheet. */}
        <rect
          className="wordmark__sheet"
          x="0"
          y="0"
          width={SHEET_W}
          height={SHEET_H}
        />
        <rect
          className="wordmark__grid"
          x="0"
          y="0"
          width={SHEET_W}
          height={SHEET_H}
        />
        <rect
          className="wordmark__grid-major"
          x="0"
          y="0"
          width={SHEET_W}
          height={SHEET_H}
        />

        {/* The type guides: cap line, x-height line, baseline. */}
        <g className="wordmark__guides">
          <line x1="0" y1={CAP_Y} x2={SHEET_W} y2={CAP_Y} vectorEffect="non-scaling-stroke" />
          <line x1="0" y1={XH_Y} x2={SHEET_W} y2={XH_Y} vectorEffect="non-scaling-stroke" />
          <line x1="0" y1={BASELINE} x2={SHEET_W} y2={BASELINE} vectorEffect="non-scaling-stroke" />
        </g>

        {/* The modular cells the word is set into. */}
        <g className="wordmark__cells">
          <rect
            x={CELL_LEFT}
            y={CELL_TOP}
            width={CELL * CELL_COUNT}
            height={CELL_BOTTOM - CELL_TOP}
            vectorEffect="non-scaling-stroke"
          />
          {[1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1={CELL_LEFT + i * CELL}
              y1={CELL_TOP}
              x2={CELL_LEFT + i * CELL}
              y2={CELL_BOTTOM}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>

        {/* The drawing's annotations. */}
        <g className="wordmark__notes">
          <text
            className="wordmark__note"
            x={sheetRight}
            y={26}
            textAnchor="end"
          >
            SF PRO · SYSTEM FONT
          </text>

          {/* Cap height, measured down the left margin. */}
          <g>
            <line
              className="wordmark__dim"
              x1={44}
              y1={CAP_Y}
              x2={44}
              y2={BASELINE}
              vectorEffect="non-scaling-stroke"
            />
            <line
              className="wordmark__dim"
              x1={44}
              y1={CAP_Y}
              x2={CELL_LEFT}
              y2={CAP_Y}
              vectorEffect="non-scaling-stroke"
            />
            <line
              className="wordmark__dim"
              x1={44}
              y1={BASELINE}
              x2={CELL_LEFT}
              y2={BASELINE}
              vectorEffect="non-scaling-stroke"
            />
            <Tick x={44} y={CAP_Y} />
            <Tick x={44} y={BASELINE} />
            <text
              className="wordmark__note"
              transform={`translate(36 ${(CAP_Y + BASELINE) / 2}) rotate(-90)`}
              textAnchor="middle"
            >
              CAP 698
            </text>
          </g>

          {/* x-height and descender, down the right margin. */}
          <g>
            <line
              className="wordmark__dim"
              x1={1316}
              y1={XH_Y}
              x2={1316}
              y2={BASELINE}
              vectorEffect="non-scaling-stroke"
            />
            <line
              className="wordmark__dim"
              x1={sheetRight}
              y1={XH_Y}
              x2={1321}
              y2={XH_Y}
              vectorEffect="non-scaling-stroke"
            />
            <line
              className="wordmark__dim"
              x1={sheetRight}
              y1={BASELINE}
              x2={1321}
              y2={BASELINE}
              vectorEffect="non-scaling-stroke"
            />
            <Tick x={1316} y={XH_Y} />
            <Tick x={1316} y={BASELINE} />
            <text
              className="wordmark__note"
              transform={`translate(1308 ${(XH_Y + BASELINE) / 2}) rotate(-90)`}
              textAnchor="middle"
            >
              X-H 516
            </text>

            <line
              className="wordmark__dim"
              x1={1348}
              y1={BASELINE}
              x2={1348}
              y2={CELL_BOTTOM}
              vectorEffect="non-scaling-stroke"
            />
            <line
              className="wordmark__dim"
              x1={sheetRight}
              y1={CELL_BOTTOM}
              x2={1353}
              y2={CELL_BOTTOM}
              vectorEffect="non-scaling-stroke"
            />
            <Tick x={1348} y={BASELINE} />
            <Tick x={1348} y={CELL_BOTTOM} />
            <text
              className="wordmark__note"
              transform={`translate(1340 ${(BASELINE + CELL_BOTTOM) / 2}) rotate(-90)`}
              textAnchor="middle"
            >
              DESC 200
            </text>
          </g>

          {/* The word's own width, along the foot of the sheet. */}
          <g>
            <line
              className="wordmark__dim"
              x1={CELL_LEFT}
              y1={372}
              x2={600}
              y2={372}
              vectorEffect="non-scaling-stroke"
            />
            <line
              className="wordmark__dim"
              x1={760}
              y1={372}
              x2={sheetRight}
              y2={372}
              vectorEffect="non-scaling-stroke"
            />
            <line
              className="wordmark__dim"
              x1={CELL_LEFT}
              y1={CELL_BOTTOM}
              x2={CELL_LEFT}
              y2={378}
              vectorEffect="non-scaling-stroke"
            />
            <line
              className="wordmark__dim"
              x1={sheetRight}
              y1={CELL_BOTTOM}
              x2={sheetRight}
              y2={378}
              vectorEffect="non-scaling-stroke"
            />
            <Tick x={CELL_LEFT} y={372} />
            <Tick x={sheetRight} y={372} />
            <text className="wordmark__note" x={680} y={376} textAnchor="middle">
              ADV 600 / TRACK 60
            </text>
          </g>
        </g>

        {/* The letters themselves, each in its own cell. */}
        {GLYPHS.map((glyph, index) => {
          const cellX = CELL_LEFT + index * CELL
          const advanceLeft = cellX + CELL / 2 - ADVANCE / 2

          const boxes: Box[] = glyph.ink.map(([fx0, fy0, fx1, fy1]) => ({
            x0: advanceLeft + fx0 * EM,
            x1: advanceLeft + fx1 * EM,
            y0: BASELINE - fy1 * EM,
            y1: BASELINE - fy0 * EM,
          }))

          return (
            <g className="wordmark__char" key={glyph.char}>
              {/* A hit area the size of the cell, so the whole column
                  answers to the pointer. */}
              <rect
                className="wordmark__hit"
                x={cellX}
                y={CELL_TOP}
                width={CELL}
                height={CELL_BOTTOM - CELL_TOP}
              />

              {boxes.map((box, i) => (
                <g key={i}>
                  <rect
                    className="wordmark__box"
                    x={box.x0}
                    y={box.y0}
                    width={box.x1 - box.x0}
                    height={box.y1 - box.y0}
                    vectorEffect="non-scaling-stroke"
                  />
                  {nodes(box).map(([x, y]) => (
                    <g key={`${x}:${y}`} transform={`translate(${x} ${y})`}>
                      <rect
                        className="wordmark__node"
                        x={-1.5}
                        y={-1.5}
                        width="3"
                        height="3"
                        vectorEffect="non-scaling-stroke"
                      />
                    </g>
                  ))}
                </g>
              ))}

              <text
                className="wordmark__glyph"
                x={cellX + CELL / 2}
                y={BASELINE}
                textAnchor="middle"
              >
                {glyph.char}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
