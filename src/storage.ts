export type State = {
  xp: number; coins: number; gems: number; energy: number; focus: number; happiness: number; streak: number;
  completed: string[]; saved: string[]; favorites: string[]; stickers: {text: string; bg: string; outfit: string}[];
  owned: string[]; results: {name: string; score: number; date: string}[]; settings: {reduceMotion: boolean; arabic: boolean; textSize: string};
};
const KEY = 'matcha-cafe-state-v1';
export const initialState: State = { xp: 180, coins: 125, gems: 3, energy: 82, focus: 68, happiness: 76, streak: 4, completed: [], saved: [], favorites: [], stickers: [], owned: [], results: [], settings: { reduceMotion: false, arabic: false, textSize: '16' } };
export function loadState(): State {
  try { const raw = localStorage.getItem(KEY); if (!raw) return initialState; return { ...initialState, ...JSON.parse(raw) }; } catch { return initialState; }
}
export function saveState(state: State) { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage may be unavailable */ } }
export function grantReward(state: State, activity: string, amount = 20): State {
  if (state.completed.includes(activity)) return state;
  return { ...state, completed: [...state.completed, activity], xp: state.xp + amount, coins: state.coins + Math.ceil(amount / 4), energy: Math.max(0, state.energy - 3), focus: Math.min(100, state.focus + 4), happiness: Math.min(100, state.happiness + 2) };
}
