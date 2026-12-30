// Almeida Pro — configuração do banco online (Supabase).
// A anon key é PÚBLICA por design (ela vai dentro do app): quem protege
// os dados é o RLS do banco, não o segredo da chave. A chave
// service_role NUNCA entra aqui nem em nenhum arquivo do app.
// Se url/anonKey ficarem vazios, o app roda 100% local, como antes.
window.AP_SUPABASE = {
  url: 'https://qecknjmnzdqmndigjjtd.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFlY2tuam1uemRxbW5kaWdqanRkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg1ODMzMjQsImV4cCI6MjExNDE1OTMyNH0.VLgACcUB8uvwTTazk_yHRY9ryM4XX90_HXQ9qzMujWA'
};

// Link de convite do grupo de WhatsApp dos alunos. É para lá que o
// botão "Falar com o Denis" do aluno aponta: quem precisa falar com o
// treinador cai direto no grupo, em vez de chamar no privado.
// Para trocar o grupo, basta trocar este link aqui.
window.WHATSAPP_GRUPO_ALUNOS = 'https://chat.whatsapp.com/HNlTlCE7ALy8kpzRoPHqrt?s=cl&p=a&iam=2';
