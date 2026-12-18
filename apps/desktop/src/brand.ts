// One font-independent mark for the desktop shell, Web UI and icon generator.
// The two heads and the shared middle stem form a single lowercase m (340 × 304).
export const brandBlue = '#304FE8';
export const brandMark = `
  <circle cx="114" cy="52" r="52"/>
  <circle cx="253" cy="76" r="39"/>
  <path d="M0 272V223C0 160 46 113 107 113C138 113 165 124 187 148C203 132 224 124 248 124C301 124 340 164 340 222V272A32 32 0 0 1 276 272V222C276 204 260 191 243 191C224 191 210 205 210 224V270A34 34 0 0 1 142 270V223A38 38 0 0 0 66 223V271A33 33 0 0 1 0 272Z"/>`;

const letterE = 'M27 52C29 61 36 66 46 66Q58 66 64 57L85 67Q74 86 45 86C18 86 0 68 0 43C0 18 18 0 44 0C71 0 88 18 87 46V52ZM27 35H61Q59 21 44 21Q31 21 27 35Z';

export function wordmarkSvg(dark: boolean): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="844" height="156" viewBox="0 0 844 156" role="img" aria-label="MeAgent">
  <g transform="translate(0 4) scale(.48)" fill="${dark ? '#91AAFF' : brandBlue}">${brandMark}</g>
  <g transform="translate(196 12) scale(.95 1)" fill="${dark ? '#FFFFFF' : '#10121B'}" fill-rule="evenodd">
    <path d="M0 108V0H33L63 50L93 0H126V108H96V52L70 94H56L30 52V108Z"/>
    <path transform="translate(133 24)" d="${letterE}"/>
    <path transform="translate(218)" d="M0 108L44 0H78L122 108H89L83 91H39L33 108ZM48 66H74L61 31Z"/>
    <path transform="translate(340 24)" d="M62 2H89V77C89 106 72 121 43 121Q16 121 3 102L24 89Q31 99 44 99Q62 99 62 80V75Q53 84 38 84C16 84 0 67 0 42C0 18 16 0 38 0Q53 0 62 10ZM27 42A18 18 0 1 0 63 42A18 18 0 1 0 27 42Z"/>
    <path transform="translate(435 24)" d="${letterE}"/>
    <path transform="translate(529 24)" d="M0 84V2H27V11Q36 0 53 0C73 0 84 14 84 35V84H56V40Q56 24 42 24Q28 24 28 41V84Z"/>
    <path transform="translate(620 7)" d="M0 19H12V0H40V19H58V42H40V71Q40 84 57 77V100C30 108 12 99 12 76V42H0Z"/>
  </g>
</svg>`;
}

export const wordmarkLight = 'data:image/svg+xml,' + encodeURIComponent(wordmarkSvg(false));
export const wordmarkDark = 'data:image/svg+xml,' + encodeURIComponent(wordmarkSvg(true));
