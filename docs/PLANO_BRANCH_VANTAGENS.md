# Plano da branch `feat/novo-layout-vantagens`

## Objetivo

Substituir a experiência atual de pastas do Clube de Vantagens por um catálogo responsivo, pesquisável e filtrável, alinhado à referência visual fornecida. Depois, publicar a branch no ambiente de homologação `https://homolog.storne.com.br`, sem afetar o site de produção.

## Estado atual

- Branch publicada no GitHub: `feat/novo-layout-vantagens`.
- Implementação do catálogo concluída e commitada.
- Registro DNS A para `homolog.storne.com.br` foi adicionado pelo usuário apontando para `86.48.5.55`.
- Na última verificação, o nome ainda não resolvia em resolvedores públicos nem no servidor; é necessário aguardar propagação e verificar novamente.
- O servidor `86.48.5.55` hospeda produção em `/www/wwwroot/storne.com.br`, processo PM2 `storne-smartcondo`, porta `3050`.
- Nenhuma configuração remota de homologação foi criada ainda.
- A senha SSH compartilhada na conversa não deve ser armazenada neste arquivo, em commits, scripts ou logs. Se continuar usando autenticação por senha, mantê-la fora do histórico do shell e dos argumentos de processo; preferir uma chave SSH dedicada.

## Implementação entregue

- `src/components/club/ClubSection.tsx`: catálogo com busca sem distinção de acentos, filtros Todos/Gastronomia/Serviços/Saúde/Casa, contagem, limpeza dos filtros e estado vazio.
- `src/components/club/PartnerCard.tsx`: cards de parceiros responsivos, selo de desconto/morador, avaliação e CTA que prioriza WhatsApp e preserva os demais meios de contato e visualização de folhetos.
- `src/app/page.tsx`: fornece o nome dinâmico do condomínio ao cabeçalho do catálogo.
- Pasta de referência `Imagens referencia/` permaneceu fora do commit.

## Validações realizadas

- `npx tsc --noEmit`: aprovado.
- ESLint nos três arquivos alterados: nenhum erro; dois avisos de `<img>` em conteúdo dinâmico de parceiros.
- `npx next build --webpack`: aprovado (Next.js 16.3.3).
- `npm run lint` completo: falha por erros preexistentes em outros arquivos do projeto; não foram corrigidos nesta branch.
- `npm run build` padrão com Turbopack: falha ao resolver caminhos UNC da unidade de rede. O build com Webpack concluiu com sucesso.

## Próximas etapas de homologação

1. Verificar propagação do registro DNS:

   ```powershell
   Resolve-DnsName homolog.storne.com.br -Type A -Server 1.1.1.1
   Resolve-DnsName homolog.storne.com.br -Type A -Server 8.8.8.8
   ```

   O resultado esperado é `86.48.5.55`.

2. Confirmar que o DNS responde antes de solicitar certificado TLS.
3. Preparar um checkout limpo da branch no servidor em `/www/wwwroot/homolog.storne.com.br`, sem copiar ou modificar arquivos da produção.
4. Instalar dependências com o lockfile e gerar o build de produção.
5. Executar como processo PM2 separado, com nome próprio (por exemplo, `storne-smartcondor-homolog`) e porta livre diferente da porta `3050` de produção (sugestão inicial: `3051`, confirmar disponibilidade no momento da instalação).
6. Criar site/vhost no aaPanel para `homolog.storne.com.br`, apontando os caminhos estáticos `_next` e proxy para a porta exclusiva de homologação.
7. Validar sintaxe do Nginx antes de recarregá-lo; recarregar apenas após teste bem-sucedido.
8. Emitir e instalar certificado TLS para homologação pelo aaPanel/Let's Encrypt após o DNS propagar.
9. Validar HTTPS, carregamento de assets, busca, filtros, CTA de contato e modal de folheto.
10. Confirmar a produção continua respondendo em `https://storne.com.br` e entregar a URL de homologação.

## Cuidados de isolamento

- Não executar `deploy.sh`: ele aponta explicitamente para produção `storne.com.br`, diretório `/www/wwwroot/storne.com.br`, porta `3050` e processo `storne-smartcondo`.
- Não reutilizar a configuração PM2 da produção sem alterar nome, diretório e porta.
- Não sobrescrever o vhost, a pasta, o processo PM2 nem o certificado de `storne.com.br`.
- Confirmar a disponibilidade da porta de homologação antes de iniciar o processo.
- Não versionar credenciais, chaves privadas, `.env` nem dados de sessão.

## Último ponto de continuidade

Retomar pela checagem de DNS. Se o nome já resolver para `86.48.5.55`, seguir as próximas etapas usando a branch remota `feat/novo-layout-vantagens`. Se ainda não resolver, aguardar a propagação do provedor DNS e repetir a consulta.
