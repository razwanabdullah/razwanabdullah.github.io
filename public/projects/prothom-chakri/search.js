// Lets the chat read the job list from jobs.js.
// The AI never sees the page itself. It can only ask for the list, and this file answers.
// It gets every job at once, so it can also explain why a job does not suit someone.
// That works for a short list. A long one would need a real search.
function describeJob(job) {
  const years = job.experience.toLocaleString('bn-BD');
  return {
    title: job.title,
    company: job.company,
    location: job.location + (job.remote ? ' (ঘরে বসেও করা যাবে)' : ''),
    experience: job.experience === 0 ? 'অভিজ্ঞতা লাগবে না' : `কমপক্ষে ${years} বছর`,
    salary: job.salary,
    skills: job.skills,
    about: job.about,
  };
}

function listJobs() {
  return {
    openToNewGraduates: JOBS.filter((job) => job.experience === 0).map(describeJob),
    needsExperience: JOBS.filter((job) => job.experience > 0).map(describeJob),
  };
}

const jobTools = {
  // What the AI is told it can do.
  async listTools() {
    return [
      {
        name: 'list_jobs',
        description:
          "Read this website's complete job list, in two groups: jobs open to new graduates, and jobs that need experience. There are no other jobs.",
        annotations: { readOnlyHint: true },
        inputSchema: { type: 'object', properties: {} },
      },
    ];
  },

  // What happens when the AI asks for the list.
  async callTool(name) {
    if (name !== 'list_jobs') throw new Error(`Unknown tool: ${name}`);
    return JSON.stringify(listJobs());
  },
};

customElements.whenDefined('aiconnect-chat').then(() => {
  document.querySelector('aiconnect-chat').tools = jobTools;
});
