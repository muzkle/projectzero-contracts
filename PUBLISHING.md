# Publicação — @projectzero/contracts (privado)

Pacote privado no **GitHub Packages**, scope `@projectzero`.

## Pré-requisito: organização GitHub `projectzero`

O scope `@projectzero` exige uma **organização** GitHub com esse nome (conta gratuita).

1. Crie em https://github.com/organizations/plan
2. Transfira este repositório para **`projectzero/projectzero-contracts`**
   - Settings → General → Transfer ownership → org `projectzero`
3. Atualize o remote local:
   ```bash
   git remote set-url origin https://github.com/projectzero/projectzero-contracts.git
   ```

> Enquanto o repo estiver em `muzkle/projectzero-contracts`, o `npm publish` com scope `@projectzero` **pode falhar**.

## Publicar nova versão

1. Altere DTOs/eventos em `src/`
2. Atualize a versão em `package.json` (semver):
   - patch: correção compatível → `0.1.0` → `0.1.1`
   - minor: campo novo opcional → `0.2.0`
   - major: breaking change → `1.0.0`
3. Commit e tag:
   ```bash
   git add .
   git commit -m "chore(contracts): bump to 0.1.1"
   git tag v0.1.1
   git push origin main --tags
   ```
4. A GitHub Action **Publish** roda no push da tag e publica no Packages.

## Instalar localmente

```bash
export NODE_AUTH_TOKEN=ghp_xxxx   # PAT com read:packages
npm ci
npm run build
```

## Consumo nos microserviços

Cada serviço usa:

```json
"@projectzero/contracts": "0.1.0"
```

Com `.npmrc`:

```
@projectzero:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

### CI (GitHub Actions)

Secret **`NODE_AUTH_TOKEN`**: PAT clássico com `read:packages` (recomendado para repos em `muzkle/*` consumindo pacote da org `projectzero`).

Alternativa: configurar em **Package settings → Manage Actions access** quais repos podem ler o pacote.

### Railway

Variável de build:

- `NODE_AUTH_TOKEN` = mesmo PAT com `read:packages`

Dockerfile usa `ARG NODE_AUTH_TOKEN` antes do `npm ci`.

## Desenvolvimento local (monorepo na mesma máquina)

Se você clonou todos os repos na mesma pasta pai:

```bash
cd projectzero-contracts && npm link
cd ../projectzero-identity-service && npm link @projectzero/contracts
```

Ou temporariamente em `package.json`: `"file:../projectzero-contracts"` (não commitar).
