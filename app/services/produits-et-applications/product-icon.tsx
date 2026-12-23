/** The products' pictos, in small squares like the site's bullets: 11 by 11,
 *  drawn below. */
const ICONS = {
  // A table, for the files it takes the place of.
  tool: `
    ###########
    #.........#
    #.........#
    ###########
    #...#.....#
    #...#.....#
    ###########
    #...#.....#
    #...#.....#
    ###########
    ...........`,
  // Someone, for the client.
  client: `
    ....###....
    ...#...#...
    ...#...#...
    ...#...#...
    ....###....
    ...........
    ..#######..
    .#.......#.
    #.........#
    #.........#
    ###########`,
  // A cloud.
  saas: `
    ...........
    ....###....
    ...#...##..
    ..#......#.
    .##......#.
    #.........#
    #.........#
    #.........#
    .#########.
    ...........
    ...........`,
  // A phone, its notch and its home bar.
  ios: `
    ..#######..
    .#..###..#.
    .#.......#.
    .#.......#.
    .#.......#.
    .#.......#.
    .#.......#.
    .#.......#.
    .#..###..#.
    .#.......#.
    ..#######..`,
};

export type ProductIconId = keyof typeof ICONS;

export function ProductIcon({ id }: { id: ProductIconId }) {
  const squares = ICONS[id]
    .trim()
    .split(/\s+/)
    .flatMap((row, y) => [...row].map((cell, x) => (cell === "#" ? `M${x * 3} ${y * 3}h2v2h-2z` : "")));
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d={squares.join("")} />
    </svg>
  );
}
