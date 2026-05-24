# Configuração GitHub Packages — checklist

Siga esta ordem **uma vez** para habilitar `@projectzero/contracts` privado.

## 1. Criar organização GitHub `projectzero`

- https://github.com/organizations/plan (plano Free)
- Nome da org: **`projectzero`** (obrigatório para o scope `@projectzero`)

## 2. Transferir o repo de contracts

- Abra https://github.com/muzkle/projectzero-contracts/settings
- **Transfer ownership** → organização `projectzero`
- Novo caminho: `projectzero/projectzero-contracts`

## 3. Criar Personal Access Token (Classic)

https://github.com/settings/tokens → **Generate new token (classic)**

Scopes:

- `read:packages`
- `write:packages` (só necessário para publicar manualmente; CI usa `GITHUB_TOKEN` no repo de contracts)
- `repo` (repos privados)

Guarde o token (`ghp_...`).

## 4. Publicar v0.1.0

No repo `projectzero/projectzero-contracts`:

```bash
git tag v0.1.0
git push origin v0.1.0
```

A Action **Publish** publica o pacote privado.

Confirme em: https://github.com/orgs/projectzero/packages

## 5. Liberar acesso aos outros repos (pacote privado)

No pacote `@projectzero/contracts` → **Package settings**:

- **Manage Actions access** → adicionar repos `muzkle/projectzero-*`  
  **ou**
- **Manage repository access** conforme necessário

## 6. Secret `NODE_AUTH_TOKEN` em cada microserviço

Em **cada** repo (identity, gateway, catalog, collection, integration, payment):

Settings → Secrets → Actions → **New repository secret**

- Name: `NODE_AUTH_TOKEN`
- Value: seu PAT (`ghp_...`)

## 7. Railway (quando for deployar)

Em cada serviço NestJS no Railway:

- Variável **`NODE_AUTH_TOKEN`** = mesmo PAT
- Build argument **`NODE_AUTH_TOKEN`** = mesmo valor (para Docker)

## 8. Atualizar lockfiles (após publicar)

Em cada microserviço, com token exportado:

```powershell
$env:NODE_AUTH_TOKEN = "ghp_xxxx"
npm install
git add package-lock.json
git commit -m "chore: lock @projectzero/contracts from GitHub Packages"
git push
```

## Desenvolvimento local (todos os repos na mesma pasta)

```powershell
cd projectzero-contracts
npm link
cd ..\projectzero-identity-service
npm link @projectzero/contracts
```
