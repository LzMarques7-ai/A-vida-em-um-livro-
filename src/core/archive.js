export function createLifeArchive() { return []; }
export function archiveLife(archive, life) {
  if (!life || archive.some(item => item.id === life.id)) return archive;
  return [...archive, { id:life.id, name:life.name, birthYear:life.birthYear, currentYear:life.currentYear, age:life.age, status:life.status, ending:life.ending??null, biography:life.biography??[], memories:life.memories??[], archivedAt:new Date().toISOString() }];
}