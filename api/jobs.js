const jobs = require('../data/jobs.json');
const { filterJobs } = require('../lib/filter');

module.exports = (req, res) => {
  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET');
    return res.end();
  }
  const query = Object.fromEntries(new URL(req.url, 'http://x').searchParams);
  const results = filterJobs(jobs, query);
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ total: jobs.length, count: results.length, results }));
};
