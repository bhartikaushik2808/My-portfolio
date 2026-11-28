const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();

const input = document.getElementById('messageInput');
const result = document.getElementById('result');
const sampleButton = document.getElementById('sampleButton');
const checkButton = document.getElementById('checkButton');

sampleButton.addEventListener('click', () => {
  input.value = 'URGENT: Your account will be suspended today. Verify your password immediately at http://example.invalid';
  input.focus();
});

checkButton.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) {
    result.className = 'result warning';
    result.innerHTML = '<strong>Please enter a fictional sample.</strong><p>Use an example only. Do not paste passwords or private messages.</p>';
    return;
  }

  const checks = [
    {test: /urgent|immediately|act now|within \d+ hours|today/i, label: 'Urgent or pressuring language'},
    {test: /password|one.?time password|otp|verification code|login details/i, label: 'Request for sensitive account information'},
    {test: /http:\/\/|https:\/\/|www\./i, label: 'A web link is present; verify its destination independently'},
    {test: /prize|winner|gift card|claim your reward/i, label: 'Unexpected prize or reward language'},
    {test: /suspended|blocked|closed|locked/i, label: 'Threat of account restriction'}
  ];
  const findings = checks.filter(item => item.test.test(text)).map(item => item.label);

  result.className = findings.length ? 'result warning' : 'result caution';
  const heading = findings.length ? 'Warning signs found in this sample' : 'No common warning signs detected';
  const explanation = findings.length
    ? 'These clues deserve caution, but they do not prove a message is malicious.'
    : 'A message can still be unsafe even when these clues are absent. Verify unexpected requests through an official channel.';
  result.innerHTML = `<strong>${heading}</strong><p>${explanation}</p>`;
  if (findings.length) {
    const list = document.createElement('ul');
    findings.forEach(item => { const li = document.createElement('li'); li.textContent = item; list.appendChild(li); });
    result.appendChild(list);
  }
  const note = document.createElement('p');
  note.textContent = 'Educational demonstration only — not a real phishing detector.';
  result.appendChild(note);
});
