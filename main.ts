import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', 'Cache Is Haunted (serving stale keys since 2019)\n');
