const COLORS: Record<string, string> = { r: '#9e1b32', g: '#1f4d3a', y: '#c8952e', w: '#fffaf0', b: '#7a4a2b', s: '#8aa98f', i: '#3b2420' };
export const SPRITES = {
  tree: '....y....|...ggg...|..ggrgg..|...ggg...|..gyggg..|.gggggrg.|..gggyg..|.grggggg.|ggggygggg|....b....|....b....',
  gift: '.yy...yy.|y..y.y..y|.yyyyyyy.|rrrryrrrr|rrrryrrrr|.rrryrrr.|.rrryrrr.|.rrryrrr.',
  cookie: '...bbb...|..bibib..|..bbbbb..|bbbbrbbbb|...bwb...|...bbb...|...bwb...|..bb.bb..|.bb...bb.',
  snowman: '...iii...|..iiiii..|..wiwiw..|..wwywi..|...rrr...|..wwiww..|.wwwwwww.|.wwwiwww.|..wwwww..',
  star: '....y....|...yyy...|yyyywyyyy|.yyywyyy.|..yyyyy..|..yy.yy..|.yy...yy.',
  heart: '.rr...rr.|rwrr.rrrr|rrrrrrrrr|rrrrrrrrr|.rrrrrrr.|..rrrrr..|...rrr...|....r....',
  bell: '....y....|...yyy...|..ywyyy..|..ywyyy..|..ywyyy..|.ywyyyyy.|yyyyyyyyy|....b....',
  candy: '..rww..|.w..rr.|.r...w.|.w...r.|.r.....|.w.....|.r.....|.w.....',
  flake: '....s....|.s..s..s.|..s.s.s..|...sss...|sssswssss|...sss...|..s.s.s..|.s..s..s.|....s....',
  envelope: 'rrrrrrrrr|wrwwwwwrw|wwrwwwrww|wwwryrwww|wwwwrwwww|wwwwwwwww|rrrrrrrrr',
  home: '....r....|...rrr...|..rrrrr..|.rrrrrrr.|.wwwwwww.|.wyywbbw.|.wyywbbw.|.wwwwbbw.',
  list: 'ggggggggg|gwwwwwwwg|gwrwiiiwg|gwwwwwwwg|gwrwiiiwg|gwwwwwwwg|gwrwiiiwg|ggggggggg',
  calendar: '.i.....i.|rrrrrrrrr|rrrrrrrrr|wwwwwwwww|wgwgwgwgw|wwwwwwwww|wgwgwrwgw|wwwwwwwww',
  cards: '..ggggg..|..gwwwg..|rrrrrgg..|rwwwrgg..|rwywrgg..|rwwwrgg..|rwwwr....|rrrrr....',
  book: '.gggggggg|.gwwwwwwg|.ggggggyg|.ggggggyg|.ggyrgggg|.gggggggg|.wwwwwwww|.gggggggg',
};
export type SpriteName = keyof typeof SPRITES;

export function PixelArt({ name, size = 40, className = '' }: { name: SpriteName; size?: number; className?: string }) {
  const rows = SPRITES[name].split('|');
  return (
    <svg width={size} height={size} viewBox={`0 0 ${rows[0]?.length ?? 9} ${rows.length}`} shapeRendering="crispEdges" className={className} aria-hidden>
      {rows.flatMap((row, y) => [...row].map((c, x) => c === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={COLORS[c]} />))}
    </svg>
  );
}

/** Pueblito de 31 casitas: se enciende una ventana por cada carta descubierta. */
export const PixelVillage = ({ lit }: { lit: number }) => (
  <svg viewBox="0 0 310 34" className="w-full" shapeRendering="crispEdges" role="img" aria-label={`Pueblito con ${lit} ventanas encendidas`}>
    {Array.from({ length: 31 }, (_, i) => {
      const top = [14, 8, 18, 11][i % 4] ?? 14;
      return (
        <g key={i} transform={`translate(${i * 10} 0)`}>
          <path d={`M0 ${top}h1v-2h2v-2h4v2h2v2h1v2H0z`} fill={i % 2 ? '#9e1b32' : '#1f4d3a'} />
          <rect x="1" y={top + 2} width="8" height={30 - top} fill="#d9b98c" />
          <rect x="3" y={top + 5} width="4" height="5" fill={i < lit ? '#ffd45c' : '#7a4a2b'} />
        </g>
      );
    })}
    <rect y="32" width="310" height="2" fill="#fffaf0" />
  </svg>
);
