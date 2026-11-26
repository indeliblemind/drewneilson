import {resolveContentSet} from '../lib/content-set';
const contentSet=resolveContentSet(import.meta.env.CONTENT_SET,import.meta.env.DEV);
// Profile and presentation settings. Content stays in one file per subject.
export const site = {
 contentSet,
 demo:contentSet==='examples',
 profile:{name:'Drew Neilson',headline:'Experience design, creative work & operations.',summary:'I build experiences, run businesses, and explore how people respond to places, stories, and systems.'},
 resume:{
  introduction:'I build experiences, run businesses, and explore how people respond to places, stories, and systems.',
  contact:[{label:'indeliblemind@gmail.com',url:'mailto:indeliblemind@gmail.com'}] as {label:string;url?:string}[],
  education:[] as {qualification:string;institution:string;period?:string}[],
 },
 resumeOrder:['harbor-studio','city-museum'],
};
