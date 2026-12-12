from specs_auth import tbl, code, box, ul
SPECS10 = []

SPECS10.append(dict(file='sec-crypto.html', anchor='sccrypto', chname='Encryption', tab='Encryption in Practice',
 title='Deep dive: encryption in practice',
 lede='How to use authenticated encryption correctly (and the one mistake that breaks AES-GCM), how envelope encryption with a key management service protects data at scale, and how HMAC signatures prove a webhook really came from who it claims.',
 diagrams=[
  ('scaead', 'AES-GCM: key, nonce, associated data, tag', 'Authenticated encryption keeps data secret and detects tampering, provided every nonce is unique.',
   'Plaintext, a key from KMS, a fresh nonce and associated data go into AES-256-GCM, producing ciphertext and a tag; a modified ciphertext fails the tag check, and reusing a nonce breaks security.'),
  ('scenv', 'Envelope encryption with KMS', 'How S3, databases and your own services encrypt terabytes while the master key never leaves the hardware.',
   'The application asks KMS for a data key, encrypts locally, stores the ciphertext with the wrapped data key, later asks KMS to unwrap it, and KMS rotates key versions.'),
  ('schmac', 'Integrity without encryption: HMAC-signed webhooks', 'Proving a request came from your payment provider, unchanged and not replayed.',
   'A payment provider signs the timestamp and body with HMAC-SHA256; the endpoint recomputes it over the raw body, compares in constant time, rejects a modified body and rejects old timestamps.')],
 ref=box('Python: AES-GCM and envelope encryption', code('''
import os, boto3
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

kms = boto3.client("kms")

def encrypt(record_id: str, plaintext: bytes) -> dict:
    dk = kms.generate_data_key(KeyId="alias/orders-key", KeySpec="AES_256")
    nonce = os.urandom(12)                                   # 96-bit, unique per message
    ct = AESGCM(dk["Plaintext"]).encrypt(nonce, plaintext, record_id.encode())  # AAD = record id
    return {"nonce": nonce, "ct": ct, "wrapped_key": dk["CiphertextBlob"]}      # store all three

def decrypt(record_id: str, blob: dict) -> bytes:
    key = kms.decrypt(CiphertextBlob=blob["wrapped_key"])["Plaintext"]
    return AESGCM(key).decrypt(blob["nonce"], blob["ct"], record_id.encode())   # raises if tampered'''), wide=True)
  + box('Verifying a webhook (Java)', code('''
// header: Signature: t=1765472400,v1=5f8a…
boolean valid(String header, byte[] rawBody, byte[] secret) throws Exception {
  Map<String,String> p = Arrays.stream(header.split(","))
      .map(kv -> kv.split("=", 2)).collect(Collectors.toMap(a -> a[0], a -> a[1]));
  long t = Long.parseLong(p.get("t"));
  if (Math.abs(Instant.now().getEpochSecond() - t) > 300) return false;   // replay window
  Mac mac = Mac.getInstance("HmacSHA256");
  mac.init(new SecretKeySpec(secret, "HmacSHA256"));
  mac.update((t + ".").getBytes(StandardCharsets.UTF_8));
  byte[] expected = mac.doFinal(rawBody);                                 // raw bytes, not re-serialized JSON
  return MessageDigest.isEqual(expected, HexFormat.of().parseHex(p.get("v1")));  // constant time
}'''))
  + box('Where each key type lives', tbl(['Key', 'Where it lives', 'Lifetime'], [
   ['KMS key (KEK)', 'Cloud KMS or HSM; never exported', 'Years, rotated yearly'],
   ['Data key (DEK)', 'Wrapped next to the data; plaintext only in memory', 'Per object or per batch'],
   ['TLS private key', 'On the server, or in an HSM / cloud certificate manager', 'Months (certificate lifetime)'],
   ['Signing key (JWT, releases)', 'KMS or HSM; publish the public key (JWKS)', 'Rotated with overlap'],
   ['HMAC shared secret', 'Secrets manager on both sides', 'Rotate with two valid secrets during overlap'],
   ['Password hash salt', 'In the hash string itself', 'Per password']]))
  + box('Post-quantum: what to do now', ul([
   'Store-now-decrypt-later is the near-term risk: data recorded today could be decrypted by a future quantum computer.',
   'Key exchange is moving first: TLS with hybrid X25519MLKEM768 is already the default in major browsers, CDNs and OpenSSL 3.5+.',
   'Symmetric crypto is fine: AES-256 and SHA-256/384 remain secure.',
   'Signatures (ML-DSA, SLH-DSA) are standardized (FIPS 204, 205) but certificate ecosystems are still moving; inventory where you use RSA and ECDSA so you can swap later (crypto agility).'])),
 sources=[('NIST SP 800-38D: GCM mode', 'https://csrc.nist.gov/pubs/sp/800/38/d/final'),
  ('AWS KMS: Envelope encryption', 'https://docs.aws.amazon.com/kms/latest/developerguide/kms-cryptography.html#enveloping'),
  ('Google Tink: cryptographic library', 'https://developers.google.com/tink'),
  ('RFC 2104: HMAC', 'https://www.rfc-editor.org/rfc/rfc2104'),
  ('Stripe: Verify webhook signatures', 'https://docs.stripe.com/webhooks#verify-events'),
  ('NIST: FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA)', 'https://csrc.nist.gov/projects/post-quantum-cryptography')]))

SPECS10.append(dict(file='sec-pki.html', anchor='scpki', chname='Certificates and PKI', tab='PKI and OpenSSL',
 title='Deep dive: PKI and OpenSSL in practice',
 lede='Designing an internal certificate authority that survives a key leak, the certificate and key file formats every platform wants differently, and a systematic way to debug certificate errors with openssl s_client.',
 diagrams=[
  ('pkiint', 'Running an internal CA', 'An offline root, an online intermediate and short-lived, automatically renewed leaf certificates.',
   'An offline root signs an intermediate and is installed in trust stores; the intermediate signs leaf certificates renewed by cert-manager; a compromised key is revoked through the CRL.'),
  ('pkiformats', 'File formats and keystores', 'PEM, DER, PKCS#12, Java keystores and the Windows store hold the same things in different wrappers.',
   'PEM files feed nginx, openssl converts them to DER and PKCS#12, the PKCS#12 file is imported into a Java keystore, and into the Windows certificate store.'),
  ('pkidebug', 'Debugging certificate errors', 'Four causes account for almost every failed handshake. openssl s_client tells you which.',
   'openssl s_client connects with SNI and reads the verify result, then checks for a missing intermediate, an expired certificate, a name mismatch and an untrusted private root.')],
 ref=box('OpenSSL command cheat sheet', code('''
# Keys and requests
openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-256 -out server.key
openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:3072 -out server.key
openssl req -new -key server.key -out server.csr \\
  -subj "/CN=api.internal" -addext "subjectAltName=DNS:api.internal,DNS:api"
openssl req -in server.csr -noout -text                  # inspect a CSR

# A tiny lab CA (use step-ca, OpenBao PKI or a cloud CA for real ones)
openssl req -x509 -new -key ca.key -days 3650 -subj "/CN=Lab Root" -out ca.pem
openssl x509 -req -in server.csr -CA ca.pem -CAkey ca.key -CAcreateserial \\
  -days 90 -copy_extensions copy -out server.crt

# Inspect and verify
openssl x509 -in server.crt -noout -subject -issuer -dates -serial -ext subjectAltName
openssl verify -CAfile ca.pem -untrusted intermediate.pem server.crt
openssl x509 -noout -modulus -in server.crt | openssl sha256   # RSA: key and cert match?
openssl rsa  -noout -modulus -in server.key | openssl sha256   #   (compare the two hashes)

# Live servers
openssl s_client -connect api.internal:443 -servername api.internal -showcerts </dev/null
openssl s_client -connect smtp.example.com:587 -starttls smtp </dev/null

# Conversions
openssl x509 -in cert.pem -outform der -out cert.der
openssl pkcs12 -export -inkey server.key -in server.crt -certfile chain.pem -out server.p12
openssl pkcs12 -in server.p12 -nodes -out all.pem               # back to PEM
keytool -importkeystore -srckeystore server.p12 -srcstoretype PKCS12 -destkeystore app.jks'''), wide=True)
  + box('Formats at a glance', tbl(['Extension', 'Contents', 'Used by'], [
   ['.pem .crt .cer (text)', 'Certificates and/or keys, base64 with BEGIN/END lines', 'Linux, nginx, Apache, most tools'],
   ['.der .cer (binary)', 'One certificate, binary', 'Windows, Java, some devices'],
   ['.key', 'Private key, usually PEM (PKCS#8)', 'Servers'],
   ['.csr', 'Certificate signing request', 'Sent to a CA'],
   ['.p12 .pfx', 'Key + certificate + chain, password-protected', 'Windows, Java, moving identities'],
   ['.jks', 'Legacy Java keystore', 'Old Java apps (prefer PKCS12)'],
   ['.crl', 'Certificate revocation list', 'Clients checking revocation']]))
  + box('verify return codes you will meet', tbl(['Code', 'Meaning', 'Usual fix'], [
   ['0', 'OK', 'Nothing'],
   ['2 / 20', 'Unable to get (local) issuer certificate', 'Serve the full chain; add the intermediate'],
   ['10', 'Certificate has expired', 'Renew; automate; check the client clock'],
   ['18', 'Self-signed certificate', 'Use a CA-issued certificate, or trust it explicitly in tests'],
   ['19', 'Self-signed certificate in chain', 'Add your private root to the client trust store'],
   ['62', 'Hostname mismatch (with -verify_hostname)', 'Add the name to subjectAltName']]))
  + box('OpenSSL versions (December 2026)', tbl(['Version', 'Status'], [
   ['4.1', 'Latest feature release (October 2026), adds DTLS 1.3'],
   ['4.0', 'April 2026; removed ENGINEs and SSL 3.0, added Encrypted Client Hello; supported to May 2027'],
   ['3.5', 'Long-term support until April 2030; ML-KEM, ML-DSA, server-side QUIC'],
   ['3.0', 'End of life since September 2026'],
   ['1.1.1 and older', 'End of life (paid extended support only)']]) + '<p>Next LTS: 4.2, planned for April 2027. Check <code>openssl version</code> on every base image.</p>'),
 sources=[('OpenSSL documentation (manual pages)', 'https://docs.openssl.org/master/man1/'),
  ('OpenSSL 4.0 release announcement', 'https://openssl-library.org/post/2026-04-14-openssl-40-final-release/'),
  ('OpenSSL release strategy and support dates', 'https://openssl-library.org/policies/releasestrat/'),
  ('RFC 5280: X.509 certificate and CRL profile', 'https://www.rfc-editor.org/rfc/rfc5280'),
  ('Smallstep: step-ca, an open-source private CA', 'https://smallstep.com/docs/step-ca/'),
  ('cert-manager documentation', 'https://cert-manager.io/docs/')]))

SPECS10.append(dict(file='sec-secrets.html', anchor='scsecrets', chname='Secrets management', tab='Secrets Management',
 title='Deep dive: secrets management',
 lede='What happens inside Vault and OpenBao on every request, how to rotate a static password without an outage, and what to do in the first hour after a key leaks.',
 diagrams=[
  ('secvault', 'Inside Vault and OpenBao', 'Seal, authenticate, authorize, audit, then hand the request to a secrets engine.',
   'Vault is unsealed by a cloud KMS, a workload logs in with a Kubernetes token, a path-based policy authorizes it, the request is audited, and the KV, database, PKI and Transit engines serve secrets.'),
  ('secrotate', 'Rotating a static secret without downtime', 'The four-step rotation used by AWS Secrets Manager, and how apps pick up the new value.',
   'A rotation function creates a pending secret, sets it in the database, tests it and promotes it to current; app instances fetch it when their cache expires; failures raise an alarm.'),
  ('secleak', 'A leaked key: the first hour', 'Keys pushed to public repositories are abused within minutes. Revoke first, investigate second, clean up last.',
   'A developer pushes a cloud key to a public repository, bots find it and launch instances, a scanning alert reaches on-call, the key is deactivated, CloudTrail shows what it did, and the account is cleaned up.')],
 ref=box('Where secrets should come from', tbl(['Platform', 'Identity (secret zero)', 'Secret store'], [
   ['Kubernetes', 'Service-account token', 'Vault/OpenBao agent or CSI driver, External Secrets Operator'],
   ['AWS', 'IAM role (instance profile, Lambda, ECS task, EKS Pod Identity)', 'Secrets Manager, SSM Parameter Store, KMS'],
   ['Azure', 'Managed identity', 'Key Vault'],
   ['Google Cloud', 'Service account (workload identity)', 'Secret Manager'],
   ['CI/CD', 'OIDC token from the CI provider', 'Cloud secret store via federation'],
   ['Developer laptop', 'SSO login', 'CLI that fetches on demand; never a shared .env in Git']]), wide=True)
  + box('Vault / OpenBao: a database role and a policy', code('''
vault secrets enable database
vault write database/config/orders \\
    plugin_name=postgresql-database-plugin \\
    connection_url="postgresql://{{username}}:{{password}}@db.internal:5432/orders" \\
    allowed_roles=orders-app username=vault password=…

vault write database/roles/orders-app db_name=orders default_ttl=1h max_ttl=24h \\
    creation_statements="CREATE ROLE \\"{{name}}\\" WITH LOGIN PASSWORD '{{password}}' VALID UNTIL '{{expiration}}';
                         GRANT SELECT, INSERT, UPDATE ON ALL TABLES IN SCHEMA public TO \\"{{name}}\\";"

# policy orders-app.hcl
path "database/creds/orders-app" { capabilities = ["read"] }

vault read database/creds/orders-app        # → a new user, lease 1h   (bao … for OpenBao)'''))
  + box('Rules that prevent most incidents', ul([
   'No secrets in source code, images, CI logs, tickets or chat. Turn on push protection and pre-commit scanning.',
   'Prefer identity federation and dynamic credentials over stored secrets.',
   'Every secret has an owner, a rotation period and an audit trail.',
   'Fetch at runtime and cache briefly; do not bake secrets into environment variables at build time.',
   'Kubernetes Secrets are only base64-encoded: enable encryption at rest, restrict RBAC, or sync from an external store.',
   'Have a written, rehearsed procedure for a leaked secret: revoke, investigate, rotate dependants, clean up.']))
  + box('Vault and OpenBao in 2026', tbl(['', 'HashiCorp Vault', 'OpenBao'], [
   ['Owner', 'IBM (HashiCorp acquisition closed February 2025)', 'Linux Foundation / OpenSSF community'],
   ['Licence', 'Business Source License (since 2023)', 'Mozilla Public License 2.0'],
   ['Current line', 'Vault 2.x (2.2, October 2026)', 'OpenBao 2.7 (October 2026)'],
   ['API and CLI', 'vault', 'Compatible API; bao CLI'],
   ['Enterprise features', 'Paid (namespaces, replication, HSM)', 'Some included (namespaces, namespace sealing)']])),
 sources=[('OWASP: Secrets management cheat sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html'),
  ('HashiCorp Vault: Database secrets engine', 'https://developer.hashicorp.com/vault/docs/secrets/databases'),
  ('OpenBao documentation', 'https://openbao.org/docs/'),
  ('AWS Secrets Manager: How rotation works', 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_how.html'),
  ('GitHub: About secret scanning and push protection', 'https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning'),
  ('External Secrets Operator', 'https://external-secrets.io/')]))

SPECS10.append(dict(file='sec-iam.html', anchor='sciam', chname='Cloud IAM', tab='Cloud IAM',
 title='Deep dive: cloud IAM in practice',
 lede='How one account safely lets another use its resources, how workloads and CI pipelines get cloud permissions without any stored keys, and a repeatable process for reaching least privilege. Examples use AWS; Azure and Google Cloud equivalents are in the reference.',
 diagrams=[
  ('iamcross', 'Cross-account roles', 'Two accounts, two policies, and a defence against the confused-deputy problem.',
   'A reporting service in account A asks STS to assume a role in account B, the trust policy allows it, temporary credentials for account B are returned and used on S3, and a vendor uses an external ID.'),
  ('iamwork', 'Workload identity: no keys at all', 'Pods, CI jobs and other clouds exchange identities they already have for temporary credentials.',
   'A pod’s service account is associated with an IAM role through the Pod Identity agent, STS issues credentials scoped to the orders table, other pods get nothing, and a GitHub Actions job federates with OIDC.'),
  ('iamlp', 'Getting to least privilege', 'Observe, generate, tighten, guard, and keep pruning.',
   'A new service starts with a broad policy in a sandbox, CloudTrail records its calls, Access Analyzer generates and validates a tight policy, SCPs add organization guardrails, and unused access is removed.')],
 ref=box('A tight identity policy and a trust policy', code('''
// identity policy on role orders-app
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["dynamodb:GetItem", "dynamodb:PutItem", "dynamodb:Query"],
    "Resource": "arn:aws:dynamodb:us-east-1:123456789012:table/orders",
    "Condition": { "StringEquals": { "aws:RequestedRegion": "us-east-1" } }
  }]
}

// trust policy on role report-reader in account B (222233334444)
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": { "AWS": "arn:aws:iam::111122223333:role/reporting-service" },
    "Action": "sts:AssumeRole",
    "Condition": { "StringEquals": { "sts:ExternalId": "c7f1…" } }
  }]
}'''), wide=True)
  + box('The same ideas in three clouds', tbl(['Concept', 'AWS', 'Azure', 'Google Cloud'], [
   ['Workload identity', 'IAM role', 'Managed identity', 'Service account'],
   ['Permission set', 'Policy (JSON)', 'Role definition', 'Role (predefined or custom)'],
   ['Grant', 'Attach policy to role', 'Role assignment at a scope', 'IAM binding on a resource'],
   ['Org guardrails', 'SCPs, RCPs', 'Azure Policy, management groups', 'Organization policies, deny policies'],
   ['Federation', 'AssumeRoleWithWebIdentity', 'Workload identity federation', 'Workload identity federation'],
   ['Audit', 'CloudTrail', 'Activity log', 'Cloud Audit Logs']]))
  + box('Evaluation order (AWS, one account)', ul([
   'Explicit Deny in any policy: denied. Nothing overrides it.',
   'SCPs / RCPs from the organization must allow it.',
   'A resource-based policy can allow it on its own (same account).',
   'Otherwise the identity policy must allow it, within any permission boundary and session policy.',
   'No matching Allow: implicitly denied.']))
  + box('Common mistakes', ul([
   'Long-lived access keys for workloads or CI. Use roles and OIDC.',
   '<code>"Action": "*"</code> or <code>"Resource": "*"</code> in production policies.',
   'Trust policies that trust a whole account root when one role would do.',
   'Wildcard <code>sts:AssumeRole</code> or <code>iam:PassRole</code>: both are privilege-escalation paths.',
   'No MFA and no alerting on root account use.',
   'Never reviewing unused roles and permissions.'])),
 sources=[('AWS: Policy evaluation logic', 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html'),
  ('AWS: Cross-account access and the confused deputy problem', 'https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html'),
  ('AWS: EKS Pod Identity', 'https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html'),
  ('AWS: IAM Access Analyzer policy generation', 'https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-policy-generation.html'),
  ('Microsoft: Azure RBAC overview', 'https://learn.microsoft.com/en-us/azure/role-based-access-control/overview'),
  ('Google Cloud: IAM overview', 'https://cloud.google.com/iam/docs/overview')]))

SPECS10.append(dict(file='sec-ad.html', anchor='scad', chname='Active Directory', tab='Active Directory',
 title='Deep dive: Active Directory security and integration',
 lede='The attack paths that turn one phished laptop into a domain compromise, and the defences that close them; how applications authenticate against AD with LDAP; and how AD and Microsoft Entra ID work together for cloud sign-in.',
 diagrams=[
  ('adattack', 'Attack paths and defences', 'Why attackers love Active Directory, and the handful of controls that stop the common paths.',
   'From a phished workstation an attacker requests service tickets for an account with a weak password and reuses an administrator’s cached credentials; group managed service accounts, tiering, LAPS and tier-0 protection close these paths.'),
  ('adldap', 'Applications and LDAP', 'How a legacy app checks a password and reads group membership, and why new apps should federate instead.',
   'A service account binds to a domain controller over LDAPS, the app searches for the user, binds as the user to check the password, reads nested group membership, and new apps use OIDC with Entra ID.'),
  ('adhybrid', 'Hybrid identity with Entra ID', 'One set of accounts for on-prem Kerberos and cloud OIDC.',
   'Entra Connect synchronizes users and password hashes from AD to Entra ID; a cloud app redirects Alice to Entra ID, Conditional Access requires MFA and a compliant device, and the app receives a token.')],
 ref=box('Hardening checklist', ul([
   'Tier your administration: separate admin accounts, privileged access workstations for tier 0, and no domain admin logons on ordinary machines.',
   'Use group managed service accounts (gMSA) for services; find and fix accounts with SPNs and old passwords.',
   'Deploy Windows LAPS so every machine has a unique, rotated local administrator password.',
   'Put privileged users in Protected Users; keep Domain Admins nearly empty.',
   'Disable NTLMv1 now and audit NTLM use; disable RC4 for Kerberos.',
   'Require LDAP signing and channel binding; use LDAPS.',
   'Monitor with Microsoft Defender for Identity or equivalent; alert on unusual Kerberos and replication requests.',
   'Back up AD (including offline copies) and practise a forest recovery.']), wide=True)
  + box('Kerberos vs NTLM vs modern protocols', tbl(['', 'Kerberos', 'NTLM', 'OIDC / SAML (Entra ID)'], [
   ['Where', 'Inside the domain', 'Legacy fallback', 'Cloud and web apps'],
   ['Proof', 'Tickets from the KDC', 'Challenge-response with password hash', 'Signed tokens from an identity provider'],
   ['Mutual authentication', 'Yes', 'No', 'Yes (TLS + signed tokens)'],
   ['MFA', 'Via smart cards / Windows Hello', 'No', 'Yes, with Conditional Access'],
   ['Status', 'Current; RC4 being removed', 'Deprecated; NTLMv1 SSO blocked from Oct 2026; off by default in the next Windows Server', 'The direction of travel']]))
  + box('Useful PowerShell', code('''
# accounts with SPNs (Kerberoasting candidates) and their password age
Get-ADUser -Filter {ServicePrincipalName -like "*"} -Properties ServicePrincipalName, PasswordLastSet |
  Select Name, PasswordLastSet

# who is in the most privileged groups (recursive)
Get-ADGroupMember "Domain Admins" -Recursive | Select Name, objectClass

# stale computer accounts
Search-ADAccount -AccountInactive -ComputersOnly -TimeSpan 90.00:00:00

# group managed service account
New-ADServiceAccount -Name svc-orders -DNSHostName svc-orders.corp.example `
  -PrincipalsAllowedToRetrieveManagedPassword "Orders-Servers"

# Kerberos tickets and encryption types on this machine
klist'''))
  + box('AD vs Entra ID', tbl(['', 'Active Directory', 'Microsoft Entra ID'], [
   ['Runs', 'Domain controllers you manage', 'Microsoft-run cloud service'],
   ['Protocols', 'Kerberos, LDAP, NTLM', 'OIDC, OAuth 2.0, SAML, SCIM'],
   ['Structure', 'Forest, domains, OUs', 'Flat tenant, administrative units'],
   ['Device management', 'Group Policy', 'Intune'],
   ['Typical use', 'File servers, on-prem apps, Windows logon', 'Microsoft 365, SaaS, cloud apps, Conditional Access']])),
 sources=[('Microsoft: Securing privileged access (tiering)', 'https://learn.microsoft.com/en-us/security/privileged-access-workstations/overview'),
  ('Microsoft: Group managed service accounts', 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/group-managed-service-accounts-overview'),
  ('Microsoft: Windows LAPS', 'https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-overview'),
  ('Microsoft: Advancing Windows security, disabling NTLM by default', 'https://techcommunity.microsoft.com/blog/windows-itpro-blog/advancing-windows-security-disabling-ntlm-by-default/4489526'),
  ('Microsoft: Manage NTLMv1 changes (October 2026 enforcement)', 'https://support.microsoft.com/help/5066470'),
  ('Microsoft: What is Microsoft Entra Connect?', 'https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/whatis-azure-ad-connect'),
  ('MITRE ATT&CK: Steal or Forge Kerberos Tickets (T1558)', 'https://attack.mitre.org/techniques/T1558/')]))
