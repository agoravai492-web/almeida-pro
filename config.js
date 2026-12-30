// Almeida Pro — configuração do banco online (Supabase).
// A anon key é PÚBLICA por design (ela vai dentro do app): quem protege
// os dados é o RLS do banco, não o segredo da chave. A chave
// service_role NUNCA entra aqui nem em nenhum arquivo do app.
// Se url/anonKey ficarem vazios, o app roda 100% local, como antes.
window.AP_SUPABASE = {
  url: 'https://qecknjmnzdqmndigjjtd.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFlY2tuam1uemRxbW5kaWdqanRkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg1ODMzMjQsImV4cCI6MjExNDE1OTMyNH0.VLgACcUB8uvwTTazk_yHRY9ryM4XX90_HXQ9qzMujWA'
};
