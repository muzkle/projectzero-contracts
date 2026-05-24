# Publicação — @muzkle/contracts (privado)

Pacote privado no **GitHub Packages** da conta **muzkle**.

## Publicar nova versão

1. Altere DTOs/eventos em `src/`
2. Bump semver em `package.json` (`0.1.0` → `0.1.1`, etc.)
3. Commit e tag:
   ```bash
   git commit -am "chore(contracts): bump to 0.1.1"
   git tag v0.1.1
   git push origin main --tags
   ```
4. A Action **Publish** publica automaticamente.

## Instalar (consumidores)

```bash
export NODE_AUTH_TOKEN=ghp_xxxx
npm install @muzkle/contracts@0.1.0
```

`.npmrc` do consumidor:

```
@muzkle:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

## Dependência nos serviços

```json
"@muzkle/contracts": "0.1.0"
```

## Versionamento

- **patch**: correção compatível
- **minor**: campo novo opcional
- **major**: breaking change — atualizar todos os microserviços
