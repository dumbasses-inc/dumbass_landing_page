'use strict';

const examples = {
  interactive: `<p class="command"><span class="prompt">❯</span> <code>dumbass</code></p>
    <div class="terminal-brand">dumbass<span>_</span><small>ships anyway</small></div>
    <p class="terminal-muted">What are we building?</p>
    <p class="user-prompt"><span>❯</span> Explain how this project is organized</p>
    <p class="terminal-action">↳ reading project files</p>
    <p class="terminal-answer">Let's start with the entry point, then follow<br class="desktop-break"> the modules that do the actual work.</p>
    <div class="terminal-status"><span>ready when you are</span><span>esc to cancel</span></div>`,
  headless: `<p class="command"><span class="prompt">❯</span> <code>dumbass -p "Summarize this project"</code></p>
    <p class="terminal-action">one prompt in. one answer out.</p>
    <div class="terminal-output">A terminal-based coding agent written in Rust.

It can read and edit files, run shell commands,
and save conversations for later.

Use the interactive UI for a conversation,
or --print for a single response.</div>
    <p class="command"><span class="prompt">❯</span> <span class="terminal-muted">back to your shell</span></p>`,
  json: `<p class="command"><span class="prompt">❯</span> <code>dumbass -p "Summarize this project" --output-format json &gt; summary.json</code></p>
    <div class="terminal-brand">less clicking.<small>more piping.</small></div>
    <p class="terminal-answer">Save a structured response to a file.<br>Feed it into the next step of your workflow.</p>
    <p class="terminal-muted">Need events as they arrive?<br>Use --output-format stream-json.</p>
    <div class="terminal-status"><span>built for your scripts, too</span><span>text / json / stream-json</span></div>`
};

document.querySelectorAll('[data-mode]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-mode]').forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    document.getElementById('terminal-content').innerHTML = examples[button.dataset.mode];
  });
});

document.getElementById('copy-install').addEventListener('click', async () => {
  const button = document.getElementById('copy-install');
  const command = document.getElementById('install-command');
  const status = document.getElementById('copy-status');
  try {
    await navigator.clipboard.writeText(command.textContent);
    button.textContent = 'Copied';
    status.textContent = 'Command copied. Paste it into your terminal.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(command);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Command selected. Press Ctrl+C (or ⌘C) to copy.';
  }
});
