// Grab references to DOM nodes
    const inputEl = document.getElementById('item-input');
    const addBtn = document.getElementById('add-btn');
    const listEl = document.getElementById('item-list');

    // Function to add a new item
    function addItem() {
      const text = inputEl.value.trim();
      if (text === '') {
        alert('Please enter something');
        return;
      }

      // Create li element
      const li = document.createElement('li');

      // Create span (or text) for the item text
      const span = document.createElement('span');
      span.textContent = text;

      // Create remove button
      const removeBtn = document.createElement('button');
      removeBtn.textContent = 'Remove';
      removeBtn.classList.add('remove-btn');

      // When remove button is clicked, remove this li
      removeBtn.addEventListener('click', () => {
        li.remove();  // modern API to remove the element from DOM :contentReference[oaicite:0]{index=0}
      });

      // Append span + button to li
      li.appendChild(span);
      li.appendChild(removeBtn);

      // Append li to ul list
      listEl.appendChild(li);

      // Clear the input
      inputEl.value = '';
      inputEl.focus();
    }

    // Attach listener to "Add" button
    addBtn.addEventListener('click', addItem);

    // Also allow Enter key to add
    inputEl.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        addItem();
      }
    });