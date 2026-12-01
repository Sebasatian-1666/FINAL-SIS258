const API = 'http://127.0.0.1:8000/api';
const USUARIO = { email: 'admin@test.com', password: '123456' };

let token = '';

async function login() {
  const r = await fetch(API + '/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(USUARIO)
  });
  if (!r.ok) throw new Error('No pude iniciar sesion en la central');
  token = (await r.json()).token;
}

async function pedir(url) {
  if (!token) await login();
  let r = await fetch(url, { headers: { Accept: 'application/json', Authorization: 'Bearer ' + token } });
  if (r.status === 401) {
    await login();
    r = await fetch(url, { headers: { Accept: 'application/json', Authorization: 'Bearer ' + token } });
  }
  return r;
}

async function Despacho(placa) {
  let r;
  try {
    r = await pedir(API + '/Despacho/' + encodeURIComponent(placa));
  } catch (e) {
    throw new Error('La central no responde');
  }
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('Error al identificar la placa');
  return r.json();
}

module.exports = { Despacho };
