const SUPABASE_URL = "https://supabase.com/dashboard/project/biizkgqizyltjbbljogk";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJpaXprZ3FpenlsdGpiYmxqb2drIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwODUyNDIsImV4cCI6MjA5MTY2MTI0Mn0.BUpKvBkts-l1qNJF04K0SRY4_BzJZJsVD3db2SReTKc";

const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

async function loadEntries() {
    const { data, error } = await db
        .from('guestbook')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error loading entries:', error);
        return;
    }

    const entriesDiv = document.getElementById('entries');

    entriesDiv.innerHTML = data.map(entry => `
    <div class="entry">
      <button onclick="deleteEntry(${entry.id})">✕</button>
      <strong>${entry.name}</strong>
      <p>${entry.message}</p>
      <small>${new Date(entry.created_at).toLocaleString()}</small>
    </div>
  `).join('');
}

document.getElementById('guest-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameValue = document.getElementById('name-input').value;
    const msgValue = document.getElementById('msg-input').value;

    const { error } = await db
        .from('guestbook')
        .insert([{ name: nameValue, message: msgValue }]);

    if (error) {
        alert('Error adding entry: ' + error.message);
        return;
    }

    document.getElementById('name-input').value = '';
    document.getElementById('msg-input').value = '';

    loadEntries();
});

async function deleteEntry(id) {
    const { error } = await db
        .from('guestbook')
        .delete()
        .eq('id', id);

    if (error) {
        console.error('Error deleting entry:', error);
        return;
    }

    loadEntries();
}

// 🚀 INITIAL LOAD
loadEntries();