// Single entry point for all Social Fluency content (all 50 chapters authored & verified).

import { levels, allChapterEntries } from './course.js';
import { cast } from './cast.js';
import alphabet from './foundations/alphabet.js';
import twisters from './foundations/twisters.js';
import goetheA1 from './exam/goethe-a1.js';

import sf_01 from './chapters/sf-01.js';
import sf_02 from './chapters/sf-02.js';
import sf_03 from './chapters/sf-03.js';
import sf_04 from './chapters/sf-04.js';
import sf_05 from './chapters/sf-05.js';
import sf_06 from './chapters/sf-06.js';
import sf_07 from './chapters/sf-07.js';
import sf_08 from './chapters/sf-08.js';
import sf_09 from './chapters/sf-09.js';
import sf_10 from './chapters/sf-10.js';
import sf_11 from './chapters/sf-11.js';
import sf_12 from './chapters/sf-12.js';
import sf_13 from './chapters/sf-13.js';
import sf_14 from './chapters/sf-14.js';
import sf_15 from './chapters/sf-15.js';
import sf_16 from './chapters/sf-16.js';
import sf_17 from './chapters/sf-17.js';
import sf_18 from './chapters/sf-18.js';
import sf_19 from './chapters/sf-19.js';
import sf_20 from './chapters/sf-20.js';
import sf_21 from './chapters/sf-21.js';
import sf_22 from './chapters/sf-22.js';
import sf_23 from './chapters/sf-23.js';
import sf_24 from './chapters/sf-24.js';
import sf_25 from './chapters/sf-25.js';
import sf_26 from './chapters/sf-26.js';
import sf_27 from './chapters/sf-27.js';
import sf_28 from './chapters/sf-28.js';
import sf_29 from './chapters/sf-29.js';
import sf_30 from './chapters/sf-30.js';
import sf_31 from './chapters/sf-31.js';
import sf_32 from './chapters/sf-32.js';
import sf_33 from './chapters/sf-33.js';
import sf_34 from './chapters/sf-34.js';
import sf_35 from './chapters/sf-35.js';
import sf_36 from './chapters/sf-36.js';
import sf_37 from './chapters/sf-37.js';
import sf_38 from './chapters/sf-38.js';
import sf_39 from './chapters/sf-39.js';
import sf_40 from './chapters/sf-40.js';
import sf_41 from './chapters/sf-41.js';
import sf_42 from './chapters/sf-42.js';
import sf_43 from './chapters/sf-43.js';
import sf_44 from './chapters/sf-44.js';
import sf_45 from './chapters/sf-45.js';
import sf_46 from './chapters/sf-46.js';
import sf_47 from './chapters/sf-47.js';
import sf_48 from './chapters/sf-48.js';
import sf_49 from './chapters/sf-49.js';
import sf_50 from './chapters/sf-50.js';

export const chapters = [sf_01, sf_02, sf_03, sf_04, sf_05, sf_06, sf_07, sf_08, sf_09, sf_10, sf_11, sf_12, sf_13, sf_14, sf_15, sf_16, sf_17, sf_18, sf_19, sf_20, sf_21, sf_22, sf_23, sf_24, sf_25, sf_26, sf_27, sf_28, sf_29, sf_30, sf_31, sf_32, sf_33, sf_34, sf_35, sf_36, sf_37, sf_38, sf_39, sf_40, sf_41, sf_42, sf_43, sf_44, sf_45, sf_46, sf_47, sf_48, sf_49, sf_50];

export const chaptersById = Object.fromEntries(chapters.map((c) => [c.id, c]));

export const exams = { 'goethe-a1': goetheA1 };

export { levels, allChapterEntries, cast, alphabet, twisters };

export function allVocabulary() {
  return chapters.flatMap((c) =>
    (c.vocabulary ?? []).map((v) => ({ ...v, chapterId: c.id, level: v.level ?? c.level })),
  );
}

export function courseMap() {
  return levels.map((level) => ({
    ...level,
    units: level.units.map((unit) => ({
      ...unit,
      chapters: unit.chapters.map((entry) => {
        const written = chaptersById[entry.id];
        return { ...entry, status: written ? written.status ?? 'ready' : 'planned', written };
      }),
    })),
  }));
}

export function nextChapterId(id) {
  const ids = allChapterEntries().map((c) => c.id).filter((cid) => chaptersById[cid]);
  const i = ids.indexOf(id);
  return i >= 0 && i < ids.length - 1 ? ids[i + 1] : null;
}

export function prevChapterId(id) {
  const ids = allChapterEntries().map((c) => c.id).filter((cid) => chaptersById[cid]);
  const i = ids.indexOf(id);
  return i > 0 ? ids[i - 1] : null;
}
