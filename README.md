# Guia do usuário do Acolhe.AL

Site de documentação para quem usa o **Acolhe.AL** (recepção, profissionais de saúde e Administrador), feito com [Docusaurus](https://docusaurus.io/) no modelo *Docs as Code*.

- GitHub Pages: https://casa-de-ranquines-al.github.io/docs-acolhe-al/
- No domínio do sistema (depois da infra abaixo): https://gestao.casaderanquines.org/documentacao/

## Rodar localmente

Requer Node.js 20 ou mais novo.

```bash
npm ci
npm run start        # http://localhost:3000/docs-acolhe-al/
npm run build        # gera build/ e falha se houver link quebrado
```

Conteúdo em `docs/` (uma pasta por categoria), novidades em `blog/`, imagens em `static/img/<categoria>/`.

## Publicar

Todo `push` na `main` roda `.github/workflows/deploy.yml` (também pode ser disparado à mão em *Actions*):

1. **build** + **deploy**: build padrão publicado no GitHub Pages (em *Settings → Pages*, a origem deve ser **GitHub Actions**).
2. **deploy-vps**: segundo build com `SITE_URL=https://gestao.casaderanquines.org BASE_URL=/documentacao/`, copiado por rsync/SSH para `/var/www/documentacao/` na VPS. Fica **pulado** enquanto a variável de repositório `DOCS_VPS_ENABLED` não for `true`.

Para testar o build do domínio do sistema localmente:

```bash
SITE_URL=https://gestao.casaderanquines.org BASE_URL=/documentacao/ npm run build
```

## Especificação

A spec do site está no repositório do sistema, em `docs/plans/guia-do-usuario-docusaurus.md` (estrutura, regras de escrita, checklist e critérios de aceite).

## Pendências de infraestrutura (spec, seção 10.1)

Feitas fora deste repositório:

1. Na VPS, criar um usuário só para o deploy da documentação e a pasta `/var/www/documentacao`, com escrita só para ele.
2. No nginx do sistema (`deploy/nginx/casa-passagem.conf` e no arquivo já instalado, editado pelo certbot), adicionar:
   ```nginx
   location /documentacao/ {
       alias /var/www/documentacao/;
       try_files $uri $uri/ $uri.html =404;  # trailingSlash: false gera pagina.html
   }
   ```
3. Neste repositório, cadastrar os segredos `DOCS_SSH_HOST`, `DOCS_SSH_USER`, `DOCS_SSH_PRIVATE_KEY` e `DOCS_SSH_PORT` (opcional, padrão 22) e a variável `DOCS_VPS_ENABLED=true`. Use uma chave própria: **nunca** a chave de deploy do sistema.
4. Não criar rota `/documentacao` no Laravel (ela ficaria escondida pelo nginx).
5. Opcional: link **Ajuda** no rodapé da barra lateral do sistema apontando para `/documentacao/`.
