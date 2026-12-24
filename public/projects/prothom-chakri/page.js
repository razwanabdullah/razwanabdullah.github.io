// Draws one card on the page for each job in jobs.js.
const list = document.getElementById('job-list');

function addText(parent, tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) {
    element.className = className;
  }
  parent.append(element);
}

for (const job of JOBS) {
  const card = document.createElement('article');
  const isForNewGraduates = job.experience === 0;
  const years = job.experience.toLocaleString('bn-BD');

  addText(card, 'h2', job.title);
  addText(card, 'p', job.company, 'company');
  addText(card, 'p', job.about);
  addText(card, 'p', `স্থান: ${job.location}${job.remote ? ' (ঘরে বসেও করা যাবে)' : ''}`);
  addText(card, 'p', `বেতন: ${job.salary}`);
  addText(card, 'p', `দক্ষতা: ${job.skills.join(', ')}`);
  addText(
    card,
    'p',
    isForNewGraduates ? 'নতুনরা আবেদন করতে পারবেন' : `অভিজ্ঞতা: কমপক্ষে ${years} বছর`,
    isForNewGraduates ? 'tag open' : 'tag',
  );

  list.append(card);
}
