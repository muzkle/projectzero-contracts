# Configuração GitHub Packages — @muzkle/contracts (privado)

Pacote privado na sua conta **muzkle**. Não é necessária organização `projectzero`.

## 1. Criar Personal Access Token (Classic)

https://github.com/settings/tokens

Scopes: `read:packages`, `write:packages`, `repo` (repos privados)

## 2. Publicar v0.1.0

No repo https://github.com/muzkle/projectzero-contracts :

```bash
git tag v0.1.0
git push origin v0.1.0
```

A Action **Publish** publica `@muzkle/contracts` em https://github.com/muzkle?tab=packages

## 3. Acesso ao pacote privado

No pacote → **Package settings** → **Manage Actions access** → adicione os repos `muzkle/projectzero-*`.

## 4. Secret `NODE_AUTH_TOKEN` no environment **Production**

Em **cada** microserviço (identity, gateway, catalog, collection, integration, payment):

Settings → **Environments** → **Production** → Environment secrets

- Name: `NODE_AUTH_TOKEN`
- Value: seu PAT (`ghp_...`)

O CI usa `environment: Production`. Se seu environment tiver outro nome, renomeie para **Production** ou edite `.github/workflows/ci.yml`.

## 5. Atualizar lockfiles (após publicar)

```powershell
$env:NODE_AUTH_TOKEN = "ghp_xxxx"
cd projectzero-identity-service
npm install
git add package-lock.json
git commit -m "chore: lock @muzkle/contracts from GitHub Packages"
git push
```

Repita nos outros 5 serviços NestJS.

## 6. Railway

Veja guia completo: [docs/RAILWAY-DEPLOY.md](../docs/RAILWAY-DEPLOY.md) (no monorepo local) ou seção Railway abaixo.

- Variável + build arg: **`NODE_AUTH_TOKEN`** = PAT com `read:packages`
- **`PORT`** fixo por serviço (3000–3005)
- **`JWT_SECRET`** e **`INTERNAL_SERVICE_KEY`** iguais em gateway + backends
- Criar 5 databases no Postgres Railway antes do deploy

## Desenvolvimento local (monorepo)

```powershell
cd projectzero-contracts
npm link
cd ..\projectzero-identity-service
npm link @muzkle/contracts
```
