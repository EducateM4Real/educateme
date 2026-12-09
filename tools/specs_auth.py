from html import escape as E
def tbl(head, rows):
    h=''.join(f'<th>{c}</th>' for c in head)
    b=''.join('<tr>'+''.join(f'<td>{c}</td>' for c in r)+'</tr>' for r in rows)
    return f'<div class="tbl"><table><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'
def code(s): return f'<div class="codebox"><pre><code>{E(s.strip())}</code></pre></div>'
def box(title, inner, wide=False): return f'<div{" class=\"wide\"" if wide else ""}><h3>{title}</h3>{inner}</div>'
def ul(items): return '<ul>'+''.join(f'<li>{i}</li>' for i in items)+'</ul>'
Y='<span class="yes">Yes</span>'; N='<span class="no">No</span>'

SPECS=[]

SPECS.append(dict(file='auth-sessions.html',ch=1,chname='Passwords, sessions and cookies',
 title='Deep dive: passwords, passkeys and sessions',
 lede='How to store and check passwords to today’s standards, how passkeys remove the shared secret altogether, and how cookie-based sessions are attacked and defended.',
 diagrams=[('pwstore','Storing and checking passwords','Length rules, breached-password screening, slow salted hashing, throttling and silent upgrades: the whole lifecycle of a password, current to NIST SP 800-63B-4 and OWASP guidance.','An auth service screens a new password against a breach list, stores an Argon2id hash, throttles login attempts and re-hashes old hashes on login.'),
  ('passkeys','Passkeys (WebAuthn)','A passkey replaces the password with a key pair. The server keeps only a public key, and the browser binds every signature to the real site, which is why passkeys cannot be phished.','A browser asks an authenticator to create a key pair for a relying party, then later signs a fresh challenge that the server verifies with the stored public key.'),
  ('csrf','Cross-site request forgery','Cookies are attached automatically, which is convenient and dangerous. Here is the attack, and the two layers that stop it.','A page on evil.example makes the browser post to bank.example with its cookie; SameSite cookies and a CSRF token with an Origin check block it.')],
 ref=box('What NIST SP 800-63B-4 (2025) says about passwords',tbl(['Topic','Requirement'],[
   ['Minimum length','15 characters if the password is the only factor; 8 if it is used as part of MFA'],
   ['Maximum length','Allow at least 64 characters'],
   ['Composition rules','Must not be imposed (no “one digit, one symbol”)'],
   ['Periodic change','Not required; force a change only on evidence of compromise'],
   ['Blocklist','Screen new passwords against common, expected and compromised values'],
   ['Password managers','Allow paste and autofill'],
   ['Failed attempts','Limit to no more than 100 consecutive failures per account']]))
  +box('Password hashing settings (OWASP minimums)',tbl(['Algorithm','Minimum settings','When'],[
   ['Argon2id','19 MiB memory, 2 iterations, parallelism 1','First choice for new systems'],
   ['scrypt','N = 2<sup>17</sup>, r = 8, p = 1','If Argon2id is unavailable'],
   ['PBKDF2-HMAC-SHA256','600,000 iterations','When FIPS-140 validation is required'],
   ['bcrypt','Cost 10 or more; inputs over 72 bytes are truncated','Legacy systems only']]))
  +box('Cookie attributes for session cookies',tbl(['Attribute','What it does'],[
   ['<code>Secure</code>','Only sent over HTTPS'],['<code>HttpOnly</code>','Invisible to JavaScript, so XSS cannot read it'],
   ['<code>SameSite=Lax</code> / <code>Strict</code>','Not sent on cross-site subrequests and POSTs (Strict: not even on links from other sites)'],
   ['<code>__Host-</code> prefix','Browser enforces Secure, Path=/ and no Domain, so subdomains cannot overwrite it'],
   ['<code>Max-Age</code>','Lifetime; pair with a server-side idle and absolute timeout']]))
  +box('Second factors compared',tbl(['Method','Phishing-resistant?','Notes'],[
   ['SMS code',N,'SIM swaps and interception; NIST treats it as a restricted authenticator'],
   ['Authenticator app (TOTP)',N,'A fake site can relay the code in real time'],
   ['Push approval',N,'MFA fatigue; use number matching'],
   ['Passkey or security key',Y,'Signature bound to the real origin; NIST requires AAL2 verifiers to offer a phishing-resistant option']]))
  +box('Spring Security: Argon2id with gradual migration',code('''
// Argon2PasswordEncoder(saltLength, hashLength, parallelism, memoryKiB, iterations)
PasswordEncoder argon2 = new Argon2PasswordEncoder(16, 32, 1, 19456, 2);

// Verify existing bcrypt hashes, write new hashes with Argon2id
Map<String, PasswordEncoder> encoders = Map.of(
    "argon2", argon2,
    "bcrypt", new BCryptPasswordEncoder(12));
PasswordEncoder encoder = new DelegatingPasswordEncoder("argon2", encoders);

// After a successful login:
if (encoder.upgradeEncoding(storedHash)) {
    userRepo.updateHash(userId, encoder.encode(rawPassword));
}'''),wide=True)
  +box('Session lifecycle checklist',ul(['Issue a new session ID at login and at privilege changes, to prevent session fixation.','Enforce both an idle timeout and an absolute lifetime on the server.','On logout, password change or reset, delete the server-side session(s), not just the cookie.','Ask for re-authentication before sensitive actions (changing email, MFA or payout details).','Return identical errors and timing for unknown users and wrong passwords.']),wide=True),
 sources=[('NIST SP 800-63B-4, Authenticators (2025)','https://pages.nist.gov/800-63-4/sp800-63b/authenticators'),('OWASP Password Storage Cheat Sheet','https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html'),('OWASP Passkey Security Cheat Sheet','https://cheatsheetseries.owasp.org/cheatsheets/Passkey_Security_Cheat_Sheet.html')]))

SPECS.append(dict(file='auth-jwt.html',ch=2,chname='JSON Web Tokens',
 title='Deep dive: JSON Web Tokens',
 lede='Every check a resource server must make before trusting a JWT, how signing keys rotate without breaking anyone, and how refresh-token rotation catches stolen tokens.',
 diagrams=[('jwtverify','Verifying a JWT, check by check','Most JWT vulnerabilities are skipped checks. This is the full sequence, ending with the algorithm-confusion attack that pinning the algorithm stops.','An incoming token is parsed, its algorithm checked against an allowlist, its key found by kid in a JWKS cache, its signature and claims verified, then authorized; a forged HS256 token is rejected at the allowlist.'),
  ('jwtrotate','Rotating signing keys','Keys must change regularly and immediately after a leak. The kid header and the JWKS endpoint let that happen with zero downtime.','An auth server publishes a new public key before signing with it, APIs refresh their caches, and the old key is removed after tokens signed with it expire.'),
  ('refreshrot','Refresh-token rotation and reuse detection','Refresh tokens live long and are worth stealing. Rotating them on every use turns a theft into a detectable event.','A legitimate app rotates its refresh token; an attacker replays the old one, the server detects reuse and revokes the whole token family.')],
 ref=box('Registered claims and headers',tbl(['Name','Where','Meaning'],[
   ['<code>iss</code>','claim','Issuer; must equal the expected issuer exactly'],['<code>sub</code>','claim','Subject: the user or client the token is about'],
   ['<code>aud</code>','claim','Audience: must include your API'],['<code>exp</code> / <code>nbf</code> / <code>iat</code>','claim','Expiry, not-before, issued-at (seconds since epoch)'],
   ['<code>jti</code>','claim','Unique token ID, for replay detection or a denylist'],['<code>scope</code>','claim','Granted scopes (RFC 9068 access tokens)'],
   ['<code>alg</code>','header','Signing algorithm; verify against your allowlist, never trust it'],['<code>kid</code>','header','Which key signed it'],
   ['<code>typ</code>','header','<code>at+jwt</code> for access tokens (RFC 9068), so ID tokens cannot be confused with them']]))
  +box('Where should a browser app keep tokens?',tbl(['Option','Can injected script steal it?','Verdict'],[
   ['Backend-for-frontend (server session)','No; it only has a cookie','Recommended (RFC 10017)'],
   ['In memory (a JS variable)','It can use it while the page is open','Acceptable for short-lived tokens'],
   ['<code>localStorage</code> / <code>sessionStorage</code>','Yes, and send it anywhere','Avoid for anything long-lived'],
   ['HttpOnly cookie set by your API','No, but requests carry it automatically','Fine for same-site APIs, with CSRF defences']]))
  +box('Signed, encrypted or opaque?',tbl(['Format','Who can read it','Use when'],[
   ['JWS (signed JWT)','Anyone; only the issuer can create it','APIs must verify locally, with no shared secrets'],
   ['JWE (encrypted JWT)','Only the holder of the decryption key','Claims must stay private from the client'],
   ['Opaque token + introspection (RFC 7662)','Nobody; the API asks the server','You need instant revocation and can afford a lookup']]))
  +box('RFC 8725 checklist, condensed',ul(['Pin the algorithm per issuer; never accept <code>none</code> unless you explicitly expect unsecured JWTs.','HMAC secrets must be long and random, never a human password.','Validate <code>iss</code> and <code>aud</code>, and <code>sub</code> where it matters.','Use explicit typing (<code>typ</code>) and mutually exclusive validation rules for different kinds of JWT.','Treat <code>kid</code>, <code>jku</code> and <code>x5u</code> as untrusted input: never fetch keys from URLs inside the token.']))
  +box('Spring Boot resource server configuration',code('''
spring:
  security:
    oauth2:
      resourceserver:
        jwt:
          issuer-uri: https://login.example.com/realms/educateme  # validates iss, discovers jwks_uri
          audiences: orders-api                                   # validates aud
          jws-algorithms: RS256                                   # algorithm allowlist'''),wide=True),
 sources=[('RFC 8725: JSON Web Token Best Current Practices','https://datatracker.ietf.org/doc/html/rfc8725'),('RFC 9068: JWT Profile for OAuth 2.0 Access Tokens','https://datatracker.ietf.org/doc/html/rfc9068'),('RFC 9700: OAuth 2.0 Security Best Current Practice','https://datatracker.ietf.org/doc/html/rfc9700'),('Auth0: Refresh token rotation','https://auth0.com/docs/secure/tokens/refresh-tokens/refresh-token-rotation')]))

SPECS.append(dict(file='auth-oauth.html',ch=3,chname='OAuth 2.0',
 title='Deep dive: OAuth 2.0 beyond the basic flow',
 lede='The other grants you will meet in production, the recommended architecture for single-page apps, and how sender-constrained tokens make theft pointless.',
 diagrams=[('clientcred','Client credentials: service to service','When no user is involved, the service itself is the client.','A billing service loads its credential, requests a client-credentials token, and calls an invoices API with it.'),
  ('device','Device authorization: TVs and command-line tools','For devices without a usable browser or keyboard, the user approves on a second device.','A smart TV gets a device code and user code, polls the token endpoint while the user approves on a phone, then receives tokens.'),
  ('bff','Backend-for-frontend for single-page apps','Tokens in browser JavaScript can be stolen by injected script. A BFF keeps them on the server.','A single-page app logs in through its backend, which runs OAuth and holds the tokens, gives the browser only a cookie, and proxies API calls.'),
  ('dpop','DPoP: tokens bound to a key','A bearer token is like cash: whoever holds it can spend it. DPoP ties the token to a key only the client has.','A client gets a DPoP-bound access token by proving a key, uses it with fresh proofs, and an attacker with the stolen token is rejected.')],
 ref=box('Grant types and their status',tbl(['Grant','For','Status'],[
   ['Authorization code + PKCE','Users in web, mobile and single-page apps','<span class="yes">Recommended.</span> RFC 9700: public clients must use PKCE, recommended for confidential clients too'],
   ['Client credentials','Service-to-service calls','<span class="yes">Recommended</span>, ideally with mTLS or private_key_jwt'],
   ['Device authorization (RFC 8628)','TVs, consoles, CLIs','<span class="yes">Recommended</span> for input-constrained devices'],
   ['Refresh token','Long sessions without re-login','For public clients: sender-constrain or rotate with reuse detection'],
   ['Implicit','Old single-page apps','<span class="no">Should not be used</span> (RFC 9700); dropped from the OAuth 2.1 draft'],
   ['Resource owner password','App collects the user’s password','<span class="no">Must not be used</span> (RFC 9700)']]),wide=True)
  +box('Authorization request and token exchange with PKCE',code('''
GET /authorize?response_type=code
    &client_id=printshop
    &redirect_uri=https%3A%2F%2Fprintshop.example%2Fcb
    &scope=photos.read
    &state=af0ifjsldkj
    &code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
    &code_challenge_method=S256

POST /token
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code
&code=SplxlOBeZQQYbYS6WxSbIA
&redirect_uri=https%3A%2F%2Fprintshop.example%2Fcb
&code_verifier=dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk''')+'<p>The verifier and challenge are the worked example from RFC 7636: the challenge is the base64url SHA-256 of the verifier.</p>')
  +box('RFC 9700 security checklist',ul(['Register redirect URIs and compare them by exact string match.','Use PKCE with S256; plain is not acceptable.','Prevent CSRF on the redirect with PKCE or a one-time state value.','Never put access tokens in URLs.','Restrict access tokens by audience and scope (least privilege).','Prefer sender-constrained tokens (DPoP or mTLS).','Avoid open redirectors on client and authorization server.']))
  +box('Where OAuth 2.1 stands',f'<p>OAuth 2.1 consolidates RFC 6749, bearer-token usage and the security best practices into one document: PKCE everywhere, no implicit or password grants, exact redirect matching. As of late 2026 it is still an Internet-Draft (revision 17, October 2026), not a published RFC. Following RFC 9700 today gets you essentially the same rules.</p>',wide=True),
 sources=[('RFC 9700: OAuth 2.0 Security Best Current Practice (Jan 2025)','https://www.rfc-editor.org/info/rfc9700'),('RFC 8628: OAuth 2.0 Device Authorization Grant','https://rfc-editor.org/rfc/rfc8628'),('RFC 9449: OAuth 2.0 DPoP','https://rfc-editor.org/rfc/rfc9449'),('RFC 10017: OAuth 2.0 for Browser-Based Applications (Aug 2026)','https://www.rfc-editor.org/rfc/rfc10017.txt'),('The OAuth 2.1 Authorization Framework (draft)','https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/')]))

SPECS.append(dict(file='auth-oidc.html',ch=4,chname='OpenID Connect',
 title='Deep dive: OpenID Connect in practice',
 lede='How clients configure themselves from one URL, what to check in every ID token, how to log users out of every app at once, and the account-linking mistake that leads to takeovers.',
 diagrams=[('oidcdisc','Discovery and ID token validation','One issuer URL is enough to configure a client. The validation steps are what make the result trustworthy.','A client reads the discovery document, caches JWKS keys, exchanges a code for tokens, validates the ID token and keys the user by issuer and subject.'),
  ('oidclogout','Logging out everywhere','Signing in once to many apps means logout has to reach them all.','App A sends the browser to the provider’s end-session endpoint; the provider posts a logout token to App B, which ends its matching sessions.'),
  ('linking','The account-linking trap','Trusting the email claim to merge accounts is one of the most common ways federated login goes wrong.','An attacker signs up at a lax identity provider with the victim’s email; an app that links accounts by email merges the attacker into the victim’s account.')],
 ref=box('Standard scopes and the claims they request',tbl(['Scope','Claims'],[
   ['<code>openid</code>','Required. Makes it an OIDC request; ID token with <code>sub</code>'],['<code>profile</code>','name, given_name, family_name, picture, locale, and more'],
   ['<code>email</code>','email, email_verified'],['<code>address</code>','address'],['<code>phone</code>','phone_number, phone_number_verified'],
   ['<code>offline_access</code>','Asks for a refresh token for use when the user is not present']]))
  +box('Three tokens, three audiences',tbl(['Token','Meant for','Format','Use it to'],[
   ['ID token','Your app (aud = your client_id)','Always a signed JWT','Learn who signed in; never send it to APIs'],
   ['Access token','The API (resource server)','Opaque or JWT','Call APIs'],
   ['Refresh token','The authorization server','Opaque','Get new tokens without user interaction']]))
  +box('Logout mechanisms',tbl(['Mechanism','How','Caveat'],[
   ['RP-initiated','App redirects to <code>end_session_endpoint</code>','Ends the provider session; other apps still need telling'],
   ['Front-channel','Provider loads each app’s logout URL in hidden iframes','Breaks when third-party cookies are blocked'],
   ['Back-channel','Provider POSTs a signed logout token to each app','Most reliable; apps need a reachable endpoint and session lookup by sid']]),wide=True)
  +box('Example ID token payload',code('''
{
  "iss": "https://login.example.com/realms/educateme",
  "sub": "248289761001",
  "aud": "printshop",
  "exp": 1765238400,
  "iat": 1765234800,
  "nonce": "n-0S6_WzA2Mj",
  "auth_time": 1765234790,
  "email": "ana@example.com",
  "email_verified": true
}''')+'<p>Sample values. Check <code>iss</code>, <code>aud</code>, <code>exp</code> and <code>nonce</code>; store the user under <code>iss</code> + <code>sub</code>.</p>')
  +box('Spring Boot as an OIDC client',code('''
spring:
  security:
    oauth2:
      client:
        registration:
          keycloak:
            client-id: printshop
            client-secret: ${CLIENT_SECRET}
            scope: openid,profile,email
        provider:
          keycloak:
            issuer-uri: https://login.example.com/realms/educateme  # discovery does the rest''')),
 sources=[('OpenID Connect Core 1.0','https://openid.net/specs/openid-connect-core-1_0.html'),('OpenID Connect Back-Channel Logout 1.0','https://openid.net/specs/openid-connect-backchannel-1_0.html'),('Auth0: Back-channel logout','https://auth0.com/docs/authenticate/login/logout/back-channel-logout')]))

SPECS.append(dict(file='auth-saml.html',ch=5,chname='SAML single sign-on',
 title='Deep dive: SAML with Keycloak, and how it breaks',
 lede='A concrete walkthrough with Keycloak and Spring Boot, what IdP-initiated login gives up, and XML signature wrapping, the attack behind several critical SAML library bugs.',
 diagrams=[('keycloak','SAML with Keycloak and Spring Boot','The same flow as the overview chapter, with the actual URLs, settings and checks from a local Keycloak and a Spring Boot service provider.','A Spring Boot app redirects Ana’s browser to Keycloak with an AuthnRequest; Keycloak authenticates her, runs mappers and posts a signed SAMLResponse back, which Spring validates.'),
  ('idpinit','IdP-initiated SSO and its risks','Starting from a portal tile is convenient, but the app loses its strongest check.','A user clicks a portal tile and the IdP posts an unsolicited response to the app; an attacker replays a captured response and is rejected by an assertion-ID cache.'),
  ('xsw','XML signature wrapping','The signature checker and the login logic can end up looking at different parts of the same document.','An attacker keeps a validly signed assertion, injects a forged one; the signature check passes on the signed element while the login logic reads the forged one.')],
 ref=box('Anatomy of a SAMLResponse (abridged)',code('''
<samlp:Response ID="_r1" InResponseTo="ARQ8f2" Destination="http://localhost:8081/login/saml2/sso/keycloak">
  <saml:Issuer>http://localhost:8080/realms/educateme</saml:Issuer>
  <samlp:Status><samlp:StatusCode Value="urn:oasis:names:tc:SAML:2.0:status:Success"/></samlp:Status>
  <saml:Assertion ID="_a1" IssueInstant="2026-12-08T19:31:02Z">
    <saml:Issuer>http://localhost:8080/realms/educateme</saml:Issuer>
    <ds:Signature> ... <ds:Reference URI="#_a1"> ... <ds:SignatureValue>...</ds:SignatureValue></ds:Signature>
    <saml:Subject>
      <saml:NameID Format="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress">ana@example.com</saml:NameID>
      <saml:SubjectConfirmation Method="urn:oasis:names:tc:SAML:2.0:cm:bearer">
        <saml:SubjectConfirmationData InResponseTo="ARQ8f2" NotOnOrAfter="2026-12-08T19:36:02Z"
            Recipient="http://localhost:8081/login/saml2/sso/keycloak"/>
      </saml:SubjectConfirmation>
    </saml:Subject>
    <saml:Conditions NotBefore="2026-12-08T19:31:00Z" NotOnOrAfter="2026-12-08T19:32:02Z">
      <saml:AudienceRestriction>
        <saml:Audience>http://localhost:8081/saml2/service-provider-metadata/keycloak</saml:Audience>
      </saml:AudienceRestriction>
    </saml:Conditions>
    <saml:AuthnStatement AuthnInstant="2026-12-08T19:31:01Z" SessionIndex="9c1e"/>
    <saml:AttributeStatement>
      <saml:Attribute Name="Role"><saml:AttributeValue>editor</saml:AttributeValue></saml:Attribute>
    </saml:AttributeStatement>
  </saml:Assertion>
</samlp:Response>''')+'<p>Sample values. The signature covers the element with ID <code>_a1</code>; everything the app trusts must come from inside that element.</p>',wide=True)
  +box('Keycloak SAML client settings that matter',tbl(['Setting','Set it to'],[
   ['Client ID','The SP entity ID, character for character'],['Valid redirect URIs','A pattern covering the ACS URL'],
   ['Assertion Consumer Service POST Binding URL','The app’s ACS endpoint'],['Name ID format','email, username or persistent'],
   ['Sign documents / Sign assertions','On (at least one); RSA-SHA256'],['Client signature required','On in production, with the SP certificate imported on the Keys tab'],
   ['Encrypt assertions','On if assertions carry sensitive attributes'],['IdP-Initiated SSO URL name','Leave empty unless you need portal-started logins']]))
  +box('Bindings',tbl(['Binding','Carries','How'],[
   ['HTTP-Redirect','AuthnRequest, LogoutRequest','Deflated and base64 in the query string; signature in query parameters'],
   ['HTTP-POST','SAMLResponse','Auto-submitting HTML form; signature inside the XML'],
   ['HTTP-Artifact','A short reference','The receiver resolves it over a back channel; rarely used']]))
  +box('Validation checklist for a service provider',ul(['Signature valid, made by the IdP’s key from metadata, covering the assertion you use.','Exactly one assertion; schema-valid document; one XML parser throughout.','Issuer equals the IdP entity ID; Audience equals your entity ID.','Destination and Recipient equal your ACS URL.','Time window: NotBefore and NotOnOrAfter, with at most a few minutes of skew.','InResponseTo matches an AuthnRequest you sent (SP-initiated).','Assertion ID not seen before, cached until it expires.']))
  +box('Spring Boot service provider',code('''
server:
  port: 8081
spring:
  security:
    saml2:
      relyingparty:
        registration:
          keycloak:
            assertingparty:
              metadata-uri: http://localhost:8080/realms/educateme/protocol/saml/descriptor''')+'<p>Spring derives the entity ID (<code>{baseUrl}/saml2/service-provider-metadata/keycloak</code>) and ACS URL (<code>{baseUrl}/login/saml2/sso/keycloak</code>) from the registration ID.</p>'),
 sources=[('Red Hat build of Keycloak: Creating a SAML client','https://docs.redhat.com/ja/documentation/red_hat_build_of_keycloak/26.0/html/server_administration_guide/client-saml-configuration'),('GitHub: Bypassing SAML SSO authentication with parser differentials','https://github.blog/security/sign-in-as-anyone-bypassing-saml-sso-authentication-with-parser-differentials/'),('NVD: CVE-2025-25292','https://nvd.nist.gov/vuln/detail/CVE-2025-25292')]))

SPECS.append(dict(file='auth-access.html',ch=6,chname='Access control',
 title='Deep dive: authorization in real systems',
 lede='Running policies as code with OPA, modelling sharing with Zanzibar-style relationships, and the object-level check whose absence tops OWASP’s API risk list.',
 diagrams=[('opa','Policy as code with Open Policy Agent','Policies written, tested and shipped like software, then evaluated next to every service.','Rego policies in git are tested and bundled, distributed to an OPA sidecar, which answers the service’s allow question and logs each decision.'),
  ('rebac','Relationship-based access (Zanzibar)','When access follows sharing, folders and groups, store relationships and let the engine walk them.','OpenFGA answers whether Ana can view a document by following tuples from the document to its folder, the folder to the sales group, and the group to Ana.'),
  ('bola','Broken object level authorization','A valid token and the right scope are not enough: the caller also has to own, or be allowed, the specific object.','User 42 changes an order ID in a request; the gateway passes it, the service checks ownership in the query, row-level security returns nothing, and the API answers 404.')],
 ref=box('RBAC, ABAC and ReBAC compared',tbl(['','RBAC','ABAC','ReBAC'],[
   ['Question it answers','Does the user’s role allow this action?','Do the attributes of user, resource and context satisfy the policy?','Is there a path of relationships from the user to this object?'],
   ['Good at','Simple, auditable, coarse permissions','Rules such as ownership, department, time, location','Sharing, folders, groups, hierarchies'],
   ['Weak at','Per-object rules; role explosion','Listing everything a user can access','Rules on arbitrary attributes'],
   ['Typical tools','Built into most frameworks; IdP roles','OPA (Rego), Cedar','OpenFGA, SpiceDB']]),wide=True)
  +box('Rego (OPA)',code('''
package orders

import rego.v1

default allow := false

# Owners may read and cancel their own orders
allow if {
    input.action in {"read", "cancel"}
    input.resource.owner == input.user.id
}

# Support staff may read any order in their region
allow if {
    input.action == "read"
    "support" in input.user.roles
    input.user.region == input.resource.region
}'''))
  +box('Cedar',code('''
// Owners may read and cancel their own orders
permit (
    principal,
    action in [Action::"read", Action::"cancel"],
    resource is Order
)
when { resource.owner == principal };

// Nobody touches archived orders, except auditors
forbid (principal, action, resource)
when { resource.status == "archived" }
unless { principal in Role::"auditor" };''')+'<p>In Cedar a matching <code>forbid</code> always overrides a <code>permit</code>.</p>')
  +box('OpenFGA model for the diagram',code('''
model
  schema 1.1

type user

type group
  relations
    define member: [user]

type folder
  relations
    define editor: [user, group#member]
    define viewer: [user, group#member] or editor

type document
  relations
    define parent: [folder]
    define editor: [user] or editor from parent
    define viewer: [user] or editor or viewer from parent'''),wide=True)
  +box('Authorization checklist',ul(['Deny by default; grant explicitly.','Object level: every endpoint that takes an ID checks the caller’s right to that object (OWASP API1:2023).','Property level: filter which fields a caller may read or set, to block mass assignment and data over-exposure (API3).','Function level: admin and internal endpoints check roles, not just authentication (API5).','Keep decisions in one place, version and test them, and log every decision.','Re-check on the server even when the UI hides a button.']),wide=True),
 sources=[('OWASP API Security Top 10 2023: API1 Broken Object Level Authorization','https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/'),('OpenFGA: Concepts','https://openfga.dev/docs/concepts'),('Cedar: Basic policy construction','https://docs.cedarpolicy.com/policies/syntax-policy.html'),('Zanzibar: Google’s Consistent, Global Authorization System (2019)','https://research.google/pubs/pub48190/')]))
