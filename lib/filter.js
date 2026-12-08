// Every search word must appear in the title or team; type and team are exact.
function filterJobs(jobs, { q = '', type = '', team = '' } = {}) {
  const words = String(q).toLowerCase().split(/\s+/).filter(Boolean);
  return jobs.filter((j) => {
    const text = `${j.title} ${j.team}`.toLowerCase();
    return (!type || j.type === type) && (!team || j.team === team) &&
      words.every((w) => text.includes(w));
  });
}
module.exports = { filterJobs };
