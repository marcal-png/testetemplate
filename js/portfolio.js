const githubUsername = 'marcal-png'; 

async function fetchGitHubProjects() {
    const container = document.getElementById('project-container');
    console.log("Iniciando busca no GitHub...");

    try {
        const response = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`);
        
        if (!response.ok) throw new Error(`Erro API: ${response.status}`);

        const repos = await response.json();
        console.log("Repositórios encontrados:", repos);

        container.innerHTML = ''; // Isso remove o TESTE e o carregamento

        repos.forEach(repo => {
            container.innerHTML += `
                <div class="col-md-4 mb-4">
                    <div class="card h-100 bg-dark text-white border-light">
                        <div class="card-body">
                            <h5 class="card-title">${repo.name}</h5>
                            <p class="card-text small">${repo.description || 'Sem descrição'}</p>
                            <a href="${repo.html_url}" target="_blank" class="btn btn-outline-info btn-sm">Ver Projeto</a>
                        </div>
                    </div>
                </div>`;
        });
    } catch (error) {
        console.error("Erro detalhado:", error);
        container.innerHTML = `<p class="text-danger">Erro: ${error.message}</p>`;
    }
}

// Garante que a função rode assim que a página abrir
fetchGitHubProjects();