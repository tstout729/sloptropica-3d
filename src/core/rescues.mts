// Numbered rows run down the chart. A boat can change one lane between buoys.
export const buoyColumns = ['FAF', 'DHB', 'EKK', 'PAB']
export const pilotSignal = 'FDKP'

export function chartError(route: number[]) {
  for (let i = 0; i < buoyColumns.length; i++) {
    if (route[i] == null || route[i] < 0) return 'Mark one buoy in each column.'
    if (buoyColumns[i][route[i]] !== pilotSignal[i]) return 'Check the flag at buoy ' + (i + 1) + ' against the ticket.'
    if (i && Math.abs(route[i] - route[i - 1]) > 1) return 'Too sharp a turn between buoys ' + i + ' and ' + (i + 1) + '. Try another flag.'
  }
  return ''
}

export function newTide() {
  return { level: 0, tied: true, aboard: false, nearMiss: false, message: 'A knot under the pier holds the orange skiff.' }
}

export function ringTide(s: ReturnType<typeof newTide>, action: 'ebb' | 'flood' | 'rope') {
  if (s.level === 3) return
  if (action === 'rope') {
    if (s.tied) {
      if (s.level === 2) { s.message = 'The knot is underwater. Can you bring it back into reach?'; return }
      s.tied = false
      s.message = 'Free! The skiff needs enough water to pass the rocks.'
    } else if (s.aboard) s.message = 'Muckle is aboard. The ferry still needs high water.'
    else if (s.level !== 2) s.message = 'Out of reach! The reef is between Muckle and the skiff.'
    else { s.aboard = true; s.message = 'Muckle catches the line. “Room for my boots?”' }
    return
  }
  if (action === 'flood' && s.level === 2 && !s.aboard) {
    s.nearMiss = true
    s.message = 'Nell grabs the bell rope. “Look where high water comes to!”'
    return
  }
  s.level = Math.max(0, s.level + (action === 'ebb' ? -1 : 1))
  if (s.aboard) s.message = s.level === 3 ? 'A whistle! The stranded ferry comes home.' : 'Muckle waves to the ferry. She needs a full tide.'
  else if (s.level === 2) s.message = s.tied ? 'The hull clears the reef, but the knot holds.' : 'The skiff slips across. Muckle reaches for you!'
  else s.message = s.level === 1 ? 'The skiff floats. The reef still breaks the surface.' : 'Low tide. The skiff settles on wet sand.'
}

// The three line commands change tension by -2, 0 and +2. A band of 1–5
// keeps the line safe. The trip also requires a net gain of two lengths.
export const towWinds = [2, -1, 3, -2, -2, 2, -2, -2]
export const towCommands = ['Ease', 'Hold', 'Haul']
export function newTow(assists: number) {
  return { beat: 0, strain: 3, length: 0, assists, message: 'Guide her in. Gain two lengths by the last wave.' }
}

export function towTurn(s: ReturnType<typeof newTow>, pull: number) {
  if (s.beat === towWinds.length) return
  const strain = s.strain + towWinds[s.beat] + pull * 2
  if (strain < 1 || strain > 5) {
    if (!s.assists) {
      s.message = strain < 1 ? 'Too slack! Take in more rope on this wave.' : 'Too tight! Give the line more room on this wave.'
      return
    }
    s.assists--
    s.message = 'The Pier Six crew catches the strain for you!'
  } else {
    s.message = pull > 0 ? 'Hand over hand. One length closer!' : pull < 0 ? 'The line slips through the winch. She rides the swell.' : 'You brace your boots against the rail.'
  }
  s.strain = Math.max(1, Math.min(5, strain))
  s.beat++
  s.length += pull
  if (s.beat === towWinds.length) {
    if (s.length >= 2) s.message = 'Two tugs from the other end. She’s safe!'
    else {
      Object.assign(s, newTow(s.assists))
      s.message = 'She circles back. Haul during lulls to gain two lengths.'
    }
  }
}
