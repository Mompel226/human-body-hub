/* ============================================================
   Human Body Hub — the topic register
   ------------------------------------------------------------
   WHEN A NEW LAB IS FINISHED, this is the file to edit HERE: give the topic a `url` and
   change `status` to "live". The lab also needs its row in labs-shared/labs.json, the front
   door's js/shelves.js, the labs script's LABS and the sitemap: docs/BUILD-NOTES.md,
   "Adding a lab", has the list.

   id      unique key
   no      Cambridge 0610 topic number, as taught here
   year    year group
   title   syllabus topic name
   lab     name of the app that covers it
   sys     the system it lights up on the plate (null = none)
   anchor  the organ the label's leader line points to
   side    which column the label sits in: "l" or "r"
   status  "live" | "build" | "planned"
   url     the published lab, or null
   detail  ONLY A FALLBACK. The stations/questions line on an open lab is read from the
           register (js/data/labs.js, generated from labs-shared/labs.json) and matched to
           this topic by its url, so it follows the lab when the lab grows. This string is
           used only if that register fails to load. Keep it right anyway —
           `node tools/status.mjs` fails if it disagrees with the register.
   ============================================================ */
window.TOPICS = [
  { id:'digestion',    no:7,  year:'Y10', side:'l', sys:'digestion',    anchor:'o-stomach',
    title:'Human nutrition',        lab:'Digestion Lab',
    blurb:'Diet, teeth, the alimentary canal and the enzymes that break food down.',
    detail:'14 stations · 123 questions',
    status:'live', url:'https://nlcsbiology.com/digestion-lab/' },

  { id:'circulation',  no:9,  year:'Y10', side:'l', sys:'circulation',  anchor:'o-heart',
    title:'Transport in animals',   lab:'Circulation Lab',
    blurb:'Double circulation, the heart, blood vessels and what blood carries.',
    detail:'12 stations · 122 questions',
    status:'live', url:'https://nlcsbiology.com/circulation-lab/' },

  { id:'immunity',     no:10, year:'Y10', side:'l', sys:'immunity',     anchor:'o-spleen',
    title:'Diseases and immunity',  lab:'Immunity Lab',
    blurb:'Pathogens, transmission, the body’s defences, antibodies and vaccination.',
    detail:'7 stations · 59 questions',
    status:'live', url:'https://nlcsbiology.com/immunity-lab/' },

  { id:'gas-exchange', no:11, year:'Y10', side:'l', sys:'gas-exchange', anchor:'o-lungs',
    title:'Gas exchange in humans', lab:'Gas Exchange Lab',
    blurb:'The breathing system, the alveoli, inspired and expired air, how the ribs and diaphragm move air, and why you breathe faster when you are active.',
    detail:'8 stations · 68 questions',
    status:'live', url:'https://nlcsbiology.com/gas-exchange-lab/' },

  { id:'respiration',  no:12, year:'Y10', side:'r', sys:'respiration',  anchor:'o-muscles',
    title:'Respiration',            lab:'Respiration Lab',
    blurb:'The uses of energy, aerobic and anaerobic respiration in the cell, yeast and temperature, lactic acid and the oxygen debt.',
    detail:'9 stations · 85 questions',
    status:'live', url:'https://nlcsbiology.com/respiration-lab/' },

  { id:'excretion',    no:13, year:'Y10', side:'r', sys:'excretion',    anchor:'o-urinary',
    title:'Excretion in humans',    lab:'Excretion Lab',
    blurb:'What is excreted and where, the liver and urea, the urinary system on a real 3D body, inside a kidney, the nephron at work, urine, and dialysis.',
    detail:'7 stations · 45 questions',
    status:'live', url:'https://nlcsbiology.com/excretion-lab/' },

  { id:'coordination', no:14, year:'Y10', side:'r', sys:'coordination', anchor:'o-brain',
    title:'Coordination and response', lab:'Coordination Lab',
    blurb:'Nerves and the reflex arc, the eye, hormones and homeostasis.',
    status:'planned', url:null },

  { id:'drugs',        no:15, year:'Y10', side:'r', sys:'drugs',        anchor:'o-veins',
    title:'Drugs',                  lab:'Drugs & AMR Lab',
    blurb:'Medicinal and recreational drugs, antibiotics and antibiotic resistance.',
    status:'planned', url:null },

  { id:'reproduction', no:16, year:'Y10', side:'r', sys:'reproduction', anchor:'o-uterus',
    title:'Reproduction',           lab:'Reproduction Lab',
    blurb:'The reproductive systems, fertilisation, the fetus, sex hormones and STIs.',
    status:'planned', url:null }
];
