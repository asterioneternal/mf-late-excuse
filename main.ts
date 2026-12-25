import { writeFileSync } from 'node:fs';
const line = "My alarm went off, but I was already late to answering it, so I let it ring out on its own.";
writeFileSync(`${process.env.MAKEFUN_OUTPUT_DIR || '/output'}/entry.txt`, line, 'utf8');
