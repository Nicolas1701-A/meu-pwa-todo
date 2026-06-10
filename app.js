// --- LOGICA DA INTERFACE DE TAREFAS ---
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
// Função para adicionar tarefa na lista visual
addBtn.addEventListener('click', () => {
if (taskInput.value.trim() !== "") {
const li = document.createElement('li');
li.textContent = taskInput.value;
taskList.appendChild(li);
taskInput.value = "";
}
});
// --- REGISTRO DO SERVICE WORKER ---
// Verifica se o navegador do usuário possui suporte para Service Workers
if ('serviceWorker' in navigator) {
// Executa o registro após a página estar totalmente carregada
window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
        .then((registration) => {
            console.log('Service Worker registrado com sucesso! Escopo:', registration.scope);
                     })
.catch((error) => {
console.log('Falha ao registrar o Service Worker:',
error);

});
});
}