import { useState } from 'react';
import { capitalize, formatDate } from '../format';
import { call } from '../api';
import Confirm from '../common/Confirm';
import Photo from '../common/Photo';

function Admins({ data, me, onChange }) {
  const admins = data.admins ?? [];
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState(null);
  const [trabajando, setTrabajando] = useState(false);
  const [quitar, setQuitar] = useState(null);
  const [errorQuitar, setErrorQuitar] = useState('');
  const unico = admins.length <= 1;

  const agregar = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setTrabajando(true);
    setMsg(null);
    try {
      await call('adminAddAdmin', { email });
      await onChange();
      setMsg({
        ok: true,
        texto: `${email.trim().toLowerCase()} ahora es admin.`,
      });
      setEmail('');
    } catch (err) {
      setMsg({ ok: false, texto: err.message });
    } finally {
      setTrabajando(false);
    }
  };

  const confirmarQuitar = async () => {
    setTrabajando(true);
    setErrorQuitar('');
    try {
      await call('adminRemoveAdmin', { email: quitar.email });
      await onChange();
      setQuitar(null);
    } catch (err) {
      setErrorQuitar(err.message);
    } finally {
      setTrabajando(false);
    }
  };

  return (
    <div className='ap-admins'>
      <form className='ap-nuevo' onSubmit={agregar}>
        <div>
          <b>Agregar un admin</b>
          <small>
            La persona tiene que haber entrado a GiftSquad antes, con un email
            verificado.
          </small>
        </div>
        <div className='ap-nuevo-campo'>
          <input
            type='email'
            placeholder='email@ejemplo.com'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label='Email del nuevo admin'
          />
          <button
            type='submit'
            className='ap-boton ap-boton-oscuro'
            disabled={trabajando || !email.trim()}>
            Agregar
          </button>
        </div>
        {msg && (
          <p className={msg.ok ? 'ap-nuevo-ok' : 'ap-conf-error'}>
            {msg.texto}
          </p>
        )}
      </form>

      <ul className='ap-admins-lista'>
        {admins.map((a) => {
          const nombre = capitalize(a.name) || a.email;
          const soyYo = a.email === me.email;
          return (
            <li key={a.email}>
              <Photo m={{ photoURL: a.photoURL, name: nombre }} grande />
              <span className='ap-u-quien'>
                <b>
                  {nombre}
                  {soyYo && <span className='ap-u-admin'>Vos</span>}
                </b>
                <small>
                  {a.email}
                  {a.addedBy && a.addedBy !== 'semilla'
                    ? ` · agregado por ${a.addedBy}`
                    : ''}
                  {a.addedAt ? ` el ${formatDate(a.addedAt)}` : ''}
                </small>
              </span>
              <button
                type='button'
                className='ap-boton ap-boton-peligro-suave'
                disabled={soyYo || unico}
                title={
                  soyYo
                    ? 'No podés quitarte el rol a vos mismo'
                    : unico
                      ? 'Tiene que haber al menos un admin'
                      : undefined
                }
                onClick={() => setQuitar(a)}>
                Quitar acceso
              </button>
            </li>
          );
        })}
      </ul>
      <p className='ap-admins-nota'>
        Siempre tiene que haber al menos un admin. No podés quitarte el acceso a
        vos mismo: lo tiene que hacer otro admin.
      </p>

      {quitar && (
        <Confirm
          titulo={`Quitar acceso a ${capitalize(quitar.name) || quitar.email}`}
          texto='Deja de poder usar este panel. Su cuenta de GiftSquad sigue funcionando igual.'
          boton='Quitar acceso'
          peligro
          trabajando={trabajando}
          error={errorQuitar}
          onConfirmar={confirmarQuitar}
          onCancelar={() => {
            setQuitar(null);
            setErrorQuitar('');
          }}
        />
      )}
    </div>
  );
}

export default Admins;
