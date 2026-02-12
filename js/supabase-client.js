// Supabase Configuration
// Replace these with your actual Supabase URL and Anon Key
const SUPABASE_URL = 'https://epbiuvjbhytkyhgqnkia.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVwYml1dmpiaHl0a3loZ3Fua2lhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA0Nzc1MTMsImV4cCI6MjA4NjA1MzUxM30.pfuIZo9t9xkOUkHqErAEj0oQOdKVmHbCXYlQY_hEBB0';

const supabaseClient = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;

// Form Submission Handler
async function submitLead(formData) {
    if (!supabaseClient) {
        console.error('Supabase client not initialized');
        return;
    }

    const { data, error } = await supabaseClient
        .from('leads')
        .insert([formData]);

    if (error) {
        console.error('Error submitting lead:', error);
        alert('There was an error submitting your request. Please try again.');
    } else {
        alert('Thank you! We will contact you shortly.');
        // Reset form or redirect
    }
}
