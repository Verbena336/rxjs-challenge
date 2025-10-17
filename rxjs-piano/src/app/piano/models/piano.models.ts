export type TKeyboardEvent = {
  type: 'keydown' | 'keyup',
  keyCode: number,
}

export type TPianoKey = {
  note: string,
  type: 'white' | 'black',
  label: string,
  hint?: string,
  leftPosition?: number,
}

export const NOTE_MAP: Map<number, string> = new Map([
  [65, 'C4'],    // A
  [87, 'C#4'],   // W  
  [83, 'D4'],    // S
  [69, 'D#4'],   // E
  [68, 'E4'],    // D
  [70, 'F4'],    // F
  [84, 'F#4'],   // T
  [71, 'G4'],    // G
  [89, 'G#4'],   // Y
  [72, 'A4'],    // H
  [85, 'A#4'],   // U
  [74, 'B4'],    // J
  [75, 'C5']     // K
]);

export const PIANO_SAMPLER = {
  urls: {
    C4: "C4.mp3",
    "D#4": "Ds4.mp3",
    "F#4": "Fs4.mp3",
    A4: "A4.mp3",
  },
  release: 1,
  baseUrl: "https://tonejs.github.io/audio/salamander/",
}

export const PIANO_KEYS: TPianoKey[] = [
  // 3-я октава
  { note: 'E3', type: 'white', label: 'E' },
  { note: 'F3', type: 'white', label: 'F' },
  { note: 'F#3', type: 'black', label: 'F#', leftPosition: 10.8 },
  { note: 'G3', type: 'white', label: 'G' },
  { note: 'G#3', type: 'black', label: 'G#', leftPosition: 16.5 },
  { note: 'A3', type: 'white', label: 'A' },
  { note: 'A#3', type: 'black', label: 'A#', leftPosition: 22 },
  { note: 'B3', type: 'white', label: 'B' },

  //4-я октава
  { note: 'C4', type: 'white', label: 'C', hint: 'A' },
  { note: 'C#4', type: 'black', label: 'C#', hint: 'W', leftPosition: 33.5 },
  { note: 'D4', type: 'white', label: 'D', hint: 'S' },
  { note: 'D#4', type: 'black', label: 'D#', hint: 'E', leftPosition: 39 },
  { note: 'E4', type: 'white', label: 'E', hint: 'D' },
  { note: 'F4', type: 'white', label: 'F', hint: 'F' },
  { note: 'F#4', type: 'black', label: 'F#', hint: 'T', leftPosition: 50.5 },
  { note: 'G4', type: 'white', label: 'G', hint: 'G' },
  { note: 'G#4', type: 'black', label: 'G#', hint: 'Y', leftPosition: 56.5 },
  { note: 'A4', type: 'white', label: 'A', hint: 'H' },
  { note: 'A#4', type: 'black', label: 'A#', hint: 'U', leftPosition: 62.5 },
  { note: 'B4', type: 'white', label: 'B', hint: 'J' },

  // 5-я октава
  { note: 'C5', type: 'white', label: 'C', hint: 'K' },
  { note: 'C#5', type: 'black', label: 'C#', leftPosition: 74 },
  { note: 'D5', type: 'white', label: 'D' },
  { note: 'D#5', type: 'black', label: 'D#', leftPosition: 79.5 },
  { note: 'E5', type: 'white', label: 'E' },
  { note: 'F5', type: 'white', label: 'F' },
  { note: 'F#5', type: 'black', label: 'F#', leftPosition: 91 },
  { note: 'G5', type: 'white', label: 'G' },
];