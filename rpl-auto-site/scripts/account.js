// Fill in both values from Supabase > Project Settings > API. The anon/publishable key is meant to be public.
// NEVER put the service_role / secret key here.
const SUPABASE_URL = "https://iydqfcrrymqbjbpsiskg.supabase.co";
const SUPABASE_KEY = "sb_publishable_pnA6QgMPXY6IwKJDVpmdtw_8vYLx-Th";
const CONTACT = "lwazizungu010906@gmail.com"; // e-mail shown in the privacy note

(() => {
if (!SUPABASE_URL || !SUPABASE_KEY || !CONTACT || !window.supabase) return;
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const W = {
 ru:{pw:'Пароль (не менее 8 символов)',in:'Войти',up:'Зарегистрироваться',forgot:'Забыли пароль?',npw:'Новый пароль',chg:'Сменить пароль',chged:'Пароль изменён',conf:'Проверьте почту и подтвердите адрес.',needmail:'Введите эл. почту',h:'Личный кабинет',mail:'Эл. почта',sent:'Проверьте почту и откройте ссылку.',ok:'Я согласен на обработку моей почты, имени и выбранных команд',priv:'Данные хранятся в сервисе Supabase и нужны только для вашего профиля. Их можно удалить в любой момент. Контакт:',name:'Имя',teams:'Любимые команды',save:'Сохранить',saved:'Сохранено',out:'Выйти',del:'Удалить аккаунт',sure:'Нажмите ещё раз для удаления',feed:'Моя лента',next:'Ближайшие матчи',last:'Последние результаты',news:'Новости',err:'Ошибка: ',none:'Пока ничего нет'},
 en:{pw:'Password (at least 8 characters)',in:'Sign in',up:'Create account',forgot:'Forgot password?',npw:'New password',chg:'Change password',chged:'Password changed',conf:'Check your email to confirm your address.',needmail:'Enter your email',h:'My account',mail:'Email',sent:'Check your email and open the link.',ok:'I agree to the processing of my email, name and chosen teams',priv:'Data is stored with Supabase and used only for your profile. You can delete it at any time. Contact:',name:'Name',teams:'Favourite teams',save:'Save',saved:'Saved',out:'Sign out',del:'Delete account',sure:'Click again to delete',feed:'My feed',next:'Next matches',last:'Latest results',news:'News',err:'Error: ',none:'Nothing yet'},
 fr:{pw:'Mot de passe (8 caractères minimum)',in:'Se connecter',up:'Créer un compte',forgot:'Mot de passe oublié ?',npw:'Nouveau mot de passe',chg:'Changer le mot de passe',chged:'Mot de passe modifié',conf:'Consultez vos e-mails pour confirmer votre adresse.',needmail:'Saisissez votre e-mail',h:'Mon compte',mail:'E-mail',sent:'Consultez vos e-mails et ouvrez le lien.',ok:'J’accepte le traitement de mon e-mail, de mon nom et de mes équipes',priv:'Les données sont stockées chez Supabase et servent uniquement à votre profil. Suppression possible à tout moment. Contact :',name:'Nom',teams:'Équipes favorites',save:'Enregistrer',saved:'Enregistré',out:'Se déconnecter',del:'Supprimer le compte',sure:'Cliquez encore pour supprimer',feed:'Mon fil',next:'Prochains matchs',last:'Derniers résultats',news:'Actualités',err:'Erreur : ',none:'Rien pour l’instant'},
 es:{pw:'Contraseña (mínimo 8 caracteres)',in:'Entrar',up:'Crear cuenta',forgot:'¿Olvidaste la contraseña?',npw:'Contraseña nueva',chg:'Cambiar contraseña',chged:'Contraseña cambiada',conf:'Revisa tu correo para confirmar la dirección.',needmail:'Escribe tu correo',h:'Mi cuenta',mail:'Correo',sent:'Revisa tu correo y abre el enlace.',ok:'Acepto el tratamiento de mi correo, nombre y equipos elegidos',priv:'Los datos se guardan en Supabase y solo se usan para tu perfil. Puedes borrarlos cuando quieras. Contacto:',name:'Nombre',teams:'Equipos favoritos',save:'Guardar',saved:'Guardado',out:'Cerrar sesión',del:'Eliminar cuenta',sure:'Pulsa otra vez para eliminar',feed:'Mi feed',next:'Próximos partidos',last:'Últimos resultados',news:'Noticias',err:'Error: ',none:'Nada todavía'}};
const box = document.createElement('section'); box.id = 'account';
document.querySelector('nav').after(box);
let user = null, prof = {name:'', teams:[]}, msg = '', armed = false, typed = '', recovering = false;
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const fail = error => { msg = W[lang].err + error.message; draw(); };
function feed(w) {
  const mine = m => prof.teams.includes(m.h) || prof.teams.includes(m.a);
  const up = (D ? D.next.map(m => ({...m, at:new Date(m.at)})) : fixtures).filter(m => mine(m) && m.at > Date.now()).slice(0, 6);
  const past = (D ? D.past : [...results[16], ...results[15]].map(r => ({h:r[1],a:r[2],hs:r[3],as:r[4],at:'2026-'+r[0]+'T12:00:00Z'}))).filter(mine).slice(0, 6);
  const list = (m, mid) => row(m.h, m.a, mid, day(new Date(m.at)));
  const part = (title, html) => { const d = el('div'); d.innerHTML = html || w.none; return [el('h3', {textContent:title}), d]; };
  const items = news.filter(x => x.t.some(t => prof.teams.includes(t))).slice(0, 8).map(x => `<p><a href="${x.s}" target="_blank" rel="noopener">${x.x[L.indexOf(lang)]}</a></p>`);
  return [el('h2', {textContent:w.feed}), ...part(w.next, up.map(m => list(m, clock(m.at))).join('')),
          ...part(w.last, past.map(m => list(m, m.hs + ':' + m.as)).join('')), ...part(w.news, items.join(''))];
}
function draw() {
  const w = W[lang];
  box.replaceChildren(el('h2', {textContent:w.h}));
  if (!user) {
    const mail = el('input', {type:'email', id:'acc-mail', required:true, placeholder:w.mail, autocomplete:'email', value:typed});
    mail.oninput = () => typed = mail.value;
    const pw = el('input', {type:'password', id:'acc-pw', required:true, minLength:8, placeholder:w.pw, autocomplete:'current-password'});
    const ok = el('input', {type:'checkbox', id:'acc-ok'});
    const enter = el('button', {textContent:w.in}), join = el('button', {type:'button', textContent:w.up}), forgot = el('button', {type:'button', textContent:w.forgot});
    const form = el('form', {}, mail, pw, el('label', {}, ok, ' ' + w.ok), el('p', {className:'note', textContent:w.priv + ' ' + CONTACT}), el('div', {className:'tabs'}, enter, join, forgot));
    const back = location.origin + location.pathname;
    form.onsubmit = async e => { e.preventDefault(); const {error} = await db.auth.signInWithPassword({email:mail.value, password:pw.value}); if (error) fail(error); };
    join.onclick = async () => { ok.required = true; const valid = form.reportValidity(); ok.required = false; if (!valid) return;
      const {data, error} = await db.auth.signUp({email:mail.value, password:pw.value, options:{emailRedirectTo:back}}); if (error) return fail(error); if (!data.session) { msg = W[lang].conf; draw(); } };
    forgot.onclick = async () => { if (!mail.value || !mail.checkValidity()) { msg = w.needmail; return draw(); }
      const {error} = await db.auth.resetPasswordForEmail(mail.value, {redirectTo:back}); if (error) return fail(error); msg = W[lang].sent; draw(); };
    box.append(form);
  } else {
    const name = el('input', {id:'acc-name', maxLength:40, value:prof.name, placeholder:w.name});
    const picks = Object.keys(T).map(k => el('label', {}, el('input', {type:'checkbox', value:k, checked:prof.teams.includes(k)}), ' ' + n(k)));
    const grid = el('div', {className:'acc-teams'}, ...picks);
    const save = el('button', {textContent:w.save}), out = el('button', {type:'button', textContent:w.out}), del = el('button', {type:'button', textContent:armed ? w.sure : w.del});
    const form = el('form', {}, el('p', {textContent:user.email}), name, el('b', {textContent:w.teams}), grid, el('div', {className:'tabs'}, save, out, del));
    form.onsubmit = async e => { e.preventDefault(); const next = {name:name.value.trim(), teams:[...grid.querySelectorAll(':checked')].map(c => c.value)};
      const {error} = await db.from('profiles').upsert({id:user.id, ...next}); if (error) return fail(error);
      prof = next; msg = W[lang].saved; if (prof.teams[0]) team = prof.teams[0]; render(); };
    out.onclick = () => db.auth.signOut();
    del.onclick = async () => { if (!armed) { armed = true; return draw(); } const {error} = await db.rpc('delete_me'); if (error) return fail(error); await db.auth.signOut(); };
    const npw = el('input', {type:'password', id:'acc-npw', required:true, minLength:8, placeholder:w.npw, autocomplete:'new-password'});
    const change = el('form', {}, npw, el('button', {textContent:w.chg}));
    change.onsubmit = async e => { e.preventDefault(); const {error} = await db.auth.updateUser({password:npw.value}); if (error) return fail(error); recovering = false; msg = W[lang].chged; draw(); };
    if (recovering) box.append(change);
    box.append(form);
    if (!recovering) box.append(change);
    if (prof.teams.length) box.append(...feed(w));
  }
  box.append(el('p', {role:'status', textContent:msg}));
}
const prev = render; render = function () { prev(); draw(); };
db.auth.onAuthStateChange((event, session) => setTimeout(async () => {
  if (event === 'PASSWORD_RECOVERY') { recovering = true; draw(); }
  const u = session ? session.user : null;
  if (u && user && u.id === user.id) return;
  user = u; prof = {name:'', teams:[]}; armed = false;
  if (u) { msg = ''; const {data, error} = await db.from('profiles').select('name,teams').eq('id', u.id).maybeSingle(); if (error) return fail(error); if (data) prof = data; if (prof.teams[0]) team = prof.teams[0]; }
  render();
}, 0));
draw();
})();
