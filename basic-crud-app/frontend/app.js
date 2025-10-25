const listEl = document.getElementById('list');
const nameInput = document.getElementById('name');
const addBtn = document.getElementById('add');

async function load() {
  const res = await fetch('/api/items');
  const body = await res.json();
  render(body.items || []);
}

function render(items) {
  listEl.innerHTML = '';
  items.forEach((it, idx) => {
    const li = document.createElement('li');
    const left = document.createElement('div');
    left.textContent = (it.completed ? '✓ ' : '') + it.name;

    const right = document.createElement('div');
    const toggle = document.createElement('button');
    toggle.textContent = it.completed ? 'Undo' : 'Done';
    toggle.onclick = async () => {
      await fetch(`/api/items/${idx}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !it.completed })
      });
      await load();
    };

    const del = document.createElement('button');
    del.textContent = 'Remover';
    del.onclick = async () => {
      await fetch(`/api/items/${idx}`, { method: 'DELETE' });
      await load();
    };

    right.appendChild(toggle);
    right.appendChild(del);
    li.appendChild(left);
    li.appendChild(right);
    listEl.appendChild(li);
  });
}

addBtn.onclick = async () => {
  const name = nameInput.value.trim();
  if (!name) return;
  await fetch('/api/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name })
  });
  nameInput.value = '';
  await load();
};

load();
