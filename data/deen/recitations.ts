import { emptyRecitation, type Recitation } from './model';

// Everything that is SAID in wudu and salah, as empty slots.
// The slot list is only a PROPOSAL: the scholar confirms each slot (slotConfirmed)
// or tells us to remove it. All texts come from the approved book.
export const RECITATIONS: Recitation[] = [
  emptyRecitation('wudu-bilow', 'Wudu — what is said at the start'),
  emptyRecitation('wudu-dhammaad', 'Wudu — du\'a after wudu'),
  emptyRecitation('takbiiratul-ixraam', 'Opening takbir (takbiratul ihram)'),
  emptyRecitation('istiftaax', 'Opening du\'a (istiftah)'),
  emptyRecitation('tacawwudh', 'Seeking refuge (ta\'awwudh) before Al-Fatiha'),
  emptyRecitation('faatixa', 'Surah Al-Fatiha'),
  emptyRecitation('suurad-gaaban', 'A short surah after Al-Fatiha'),
  emptyRecitation('takbiir-intiqaal', 'Takbir when moving between positions'),
  emptyRecitation('rukuuc-dhikr', 'Dhikr in ruku\''),
  emptyRecitation('ictidaal-kac', 'Words when rising from ruku\''),
  emptyRecitation('ictidaal-taagan', 'Words when standing after ruku\''),
  emptyRecitation('sujuud-dhikr', 'Dhikr in sujud'),
  emptyRecitation('jalsa-duco', 'Du\'a when sitting between the two sujud'),
  emptyRecitation('tashahhud-hore', 'First tashahhud'),
  emptyRecitation('tashahhud-dambe', 'Final tashahhud'),
  emptyRecitation('salawaat', 'Salawat on the Prophet ﷺ (in the final tashahhud)'),
  emptyRecitation('duco-salaanta-kahor', 'Du\'a before the salam'),
  emptyRecitation('salaan', 'The salam (ending the prayer)'),
];

export function findRecitation(id: string): Recitation | undefined {
  return RECITATIONS.find((r) => r.id === id);
}
