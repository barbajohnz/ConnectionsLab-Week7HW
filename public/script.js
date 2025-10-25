// Get the form element
let moodForm = document.getElementById('moodForm');

// Listen for form submission
moodForm.addEventListener('submit', async (event) => {
  event.preventDefault(); // Prevent page reload
  
  // Get the values from the form
  let mood = document.getElementById('mood').value;
  let note = document.getElementById('note').value;
  let timestamp = new Date().toLocaleString();
  
  // Create data object
  let data = {
    mood: mood,
    note: note,
    timestamp: timestamp
  };
  
  // Send POST request to server
  let response = await fetch('/new-data', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });
  
  let result = await response.json();
  
  // Show success message
  document.getElementById('message').innerHTML = `<p>${result.message}</p>`;
  
  // Clear the form
  moodForm.reset();
  
  // Automatically reload moods after submitting
  loadMoods();
});

// Function to load all moods from the server
async function loadMoods() {
  // Send GET request to server
  let response = await fetch('/data');
  let moods = await response.json();
  
  // Display the moods
  let moodList = document.getElementById('moodList');
  moodList.innerHTML = ''; // Clear previous content
  
  if (moods.length === 0) {
    moodList.innerHTML = '<p>No moods recorded yet.</p>';
  } else {
    moods.forEach(entry => {
      moodList.innerHTML += `
        <div style="border: 1px solid #ccc; padding: 10px; margin: 10px 0;">
          <strong>Mood:</strong> ${entry.mood}<br>
          <strong>Note:</strong> ${entry.note || 'No note'}<br>
          <strong>Time:</strong> ${entry.timestamp}
        </div>
      `;
    });
  }
}

// Load moods when button is clicked
document.getElementById('loadMoods').addEventListener('click', loadMoods);