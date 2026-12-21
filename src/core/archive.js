export function createLifeArchive() { return []; }
export function archiveLife(archive, life) {
  if (!life || !life.endedAt || archive.some(item => item.id === life.id)) return archive;
  return [...archive, {
    id: life.id, name: life.name, birthYear: life.birthYear, deathYear: life.currentYear,
    ageAtDeath: life.age, cause: life.ending?.cause ?? "não registrada",
    biography: life.biography ?? [], memories: life.memories ?? [],
    archivedAt: new Date().toISOString()
  }];
}
