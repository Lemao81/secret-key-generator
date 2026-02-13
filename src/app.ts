const cryptoKey = await crypto.subtle.generateKey({ name: 'HMAC', hash: { name: 'SHA-256' } }, true, ['sign', 'verify'])
const webKey = await crypto.subtle.exportKey('jwk', cryptoKey);

console.log(webKey.k)

export {}