const F: Record<string, string[]> = {
  P: ['██████╗ ', '██╔══██╗', '██████╔╝', '██╔═══╝ ', '██║     ', '╚═╝     '],
  I: ['██╗', '██║', '██║', '██║', '██║', '╚═╝'],
  E: ['███████╗', '██╔════╝', '█████╗  ', '██╔══╝  ', '███████╗', '╚══════╝'],
  R: ['██████╗ ', '██╔══██╗', '██████╔╝', '██╔══██╗', '██║  ██║', '╚═╝  ╚═╝'],
  O: [' ██████╗ ', '██╔═══██╗', '██║   ██║', '██║   ██║', '╚██████╔╝', ' ╚═════╝ '],
  Z: ['███████╗', '╚══███╔╝', '  ███╔╝ ', ' ███╔╝  ', '███████╗', '╚══════╝'],
}

export function figlet(word: string, accentAt = -1) {
  const letters = word.split('').map((c) => F[c])
  const rows = Array.from({ length: 6 }, (_, r) => letters.map((l) => l[r]).join(''))
  if (accentAt >= 0) {
    const off = letters.slice(0, accentAt).reduce((n, l) => n + l[0].length, 0)
    const w = letters.reduce((n, l) => n + l[0].length, 0)
    const acc = ' '.repeat(off + 3) + '▄█▀'
    rows.unshift(acc.padEnd(w))
  } else rows.unshift(' '.repeat(rows[0].length))
  return rows
}
