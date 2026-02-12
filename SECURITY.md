# Security Notice

## ⚠️ CRITICAL: Exposed Secrets

The `.env` file containing production secrets was previously committed to this public repository.

### Immediate Actions Required

1. **Rotate ALL secrets immediately:**
   - `JWT_SECRET`
   - `ADMIN_JWT_SECRET`
   - `API_TOKEN_SALT`
   - `TRANSFER_TOKEN_SALT`
   - `APP_KEYS`

2. **Generate new secrets:**
   ```bash
   # Generate a new secret
   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   ```

3. **Update your production `.env` file** with the new secrets (never commit it!)

4. **Review access logs** for any unauthorized access

### Best Practices Going Forward

- Never commit `.env` files
- Use `.env.example` for documentation
- Rotate secrets regularly
- Use environment-specific secrets (dev/staging/production)
- Consider using a secrets manager (1Password, Vault, etc.)

## Reporting Security Issues

Please report security vulnerabilities privately to the repository owner.
