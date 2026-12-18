import { useState } from 'react';
import { capitalize, formatDate, formatDateTime } from '../format';
import { PROVIDER } from '../constants';
import { call } from '../api';
import GroupIcon from '../common/GroupIcon';
import Confirm from '../common/Confirm';
import Action from '../common/Action';
import Photo from '../common/Photo';
import Modal from '../common/Modal';

function UserDetail({ u, data, me = {}, onChange, onClose }) {
  const [conf, setConf] = useState(null);
  const [trabajando, setTrabajando] = useState(false);
  const [error, setError] = useState('');
  const grupos = data.groups
    .filter((g) => g.members.some((m) => m.id === u.id))
    .sort((a, b) => b.itemCount - a.itemCount);
  const nombre = capitalize(u.displayName) || u.email;
  const esYo = u.id === me.uid;
  const motivo = 'Es admin: primero quitale el rol en la pestaña Admins.';

  const acciones = {
    pausar: {
      titulo: `Pausar la cuenta de ${nombre}`,
      texto:
        'No va a poder entrar a GiftSquad hasta que la reactives, y se le cierra la sesión actual. Sus datos no se tocan.',
      boton: 'Pausar cuenta',
      correr: () => call('adminSetUserDisabled', { uid: u.id, disabled: true }),
    },
    reactivar: {
      titulo: `Reactivar la cuenta de ${nombre}`,
      texto: 'Va a poder volver a entrar a GiftSquad.',
      boton: 'Reactivar cuenta',
      correr: () =>
        call('adminSetUserDisabled', { uid: u.id, disabled: false }),
    },
    admin: {
      titulo: `Dar acceso de admin a ${nombre}`,
      texto:
        'Va a poder ver todo el panel y pausar, eliminar y crear admins. Tiene que haber entrado con un email verificado.',
      boton: 'Hacer admin',
      correr: () => call('adminAddAdmin', { email: u.email }),
    },
    eliminar: {
      titulo: `Eliminar a ${nombre}`,
      texto:
        'Se borra su cuenta y todo lo suyo: ítems, reservas, grupos que creó y sorteos que organizó. Los grupos con más gente pasan a los demás miembros. No se puede deshacer.',
      boton: 'Eliminar para siempre',
      peligro: true,
      escribir: 'ELIMINAR',
      correr: () => call('adminDeleteUser', { uid: u.id }),
    },
  };

  const ejecutar = async () => {
    setTrabajando(true);
    setError('');
    try {
      await acciones[conf].correr();
      await onChange();
      setConf(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setTrabajando(false);
    }
  };

  if (conf) {
    const a = acciones[conf];
    return (
      <Confirm
        titulo={a.titulo}
        texto={a.texto}
        boton={a.boton}
        peligro={a.peligro}
        escribir={a.escribir}
        trabajando={trabajando}
        error={error}
        onConfirmar={ejecutar}
        onCancelar={() => {
          setConf(null);
          setError('');
        }}
      />
    );
  }

  return (
    <Modal
      titulo={nombre}
      sub={u.username ? `@${u.username}` : u.email}
      icono={<Photo m={{ photoURL: u.photoURL, name: nombre }} grande />}
      onClose={onClose}>
      <h4>Cuenta</h4>
      <dl className='ap-ajustes'>
        <div>
          <dt>Email</dt>
          <dd>{u.email || '—'}</dd>
        </div>
        <div>
          <dt>Ingresa con</dt>
          <dd>{PROVIDER[u.provider] ?? u.provider ?? '—'}</dd>
        </div>
        <div>
          <dt>Último ingreso</dt>
          <dd>{u.lastSignIn ? formatDateTime(u.lastSignIn) : 'Nunca'}</dd>
        </div>
        <div>
          <dt>Fecha de alta</dt>
          <dd>{formatDate(u.createdAt)}</dd>
        </div>
        <div>
          <dt>Notificaciones</dt>
          <dd>{u.hasPush ? 'Activadas' : 'Sin activar'}</dd>
        </div>
        <div>
          <dt>Estado</dt>
          <dd>{u.disabled ? 'Pausada' : 'Activa'}</dd>
        </div>
        <div>
          <dt>Rol</dt>
          <dd>{u.isAdmin ? 'Admin' : 'Usuario'}</dd>
        </div>
      </dl>
      <h4>Actividad</h4>
      <dl className='ap-ajustes'>
        <div>
          <dt>Grupos a los que pertenece</dt>
          <dd>{u.groupCount}</dd>
        </div>
        <div>
          <dt>Ítems en su lista</dt>
          <dd>{u.itemCount}</dd>
        </div>
      </dl>
      <h4>Administrar</h4>
      <div className='ap-acciones-lista'>
        {u.disabled && !esYo && (
          <Action
            titulo='Cuenta pausada'
            texto='No puede entrar a GiftSquad.'
            boton='Reactivar'
            onClick={() => setConf('reactivar')}
          />
        )}
        {!u.disabled && !esYo && (
          <Action
            titulo='Pausar cuenta'
            texto='Le impide entrar sin borrar nada.'
            boton='Pausar'
            onClick={() => setConf('pausar')}
            deshabilitado={u.isAdmin}
            motivo={motivo}
          />
        )}
        {!u.isAdmin && (
          <Action
            titulo='Dar acceso de admin'
            texto='Podrá usar este panel.'
            boton='Hacer admin'
            onClick={() => setConf('admin')}
            deshabilitado={!u.email || u.disabled}
            motivo={u.disabled ? 'Está pausada.' : 'No tiene email.'}
          />
        )}
        {!esYo && (
          <Action
            titulo='Eliminar usuario'
            texto='Borra su cuenta y todos sus datos.'
            boton='Eliminar'
            peligro
            onClick={() => setConf('eliminar')}
            deshabilitado={u.isAdmin}
            motivo={motivo}
          />
        )}
        {esYo && (
          <div className='ap-accion'>
            <div>
              <b>Es tu cuenta</b>
              <small>No podés pausarla ni eliminarla desde el panel.</small>
            </div>
          </div>
        )}
      </div>
      <h4>Grupos</h4>
      {grupos.length === 0 ? (
        <p className='pl-vacio'>No pertenece a ningún grupo.</p>
      ) : (
        <ul className='ap-miembros'>
          {grupos.map((g) => (
            <li key={g.id}>
              <span className='ap-emoji ap-emoji-s'>
                <GroupIcon emoji={g.emoji} size={16} />
              </span>
              <span className='ap-g-nombre'>
                {g.name}
                {g.ownerId !== u.id && (
                  <small>de {capitalize(g.ownerName)}</small>
                )}
              </span>
              <em className='ap-g-der'>
                <span>
                  {g.itemCount} {g.itemCount === 1 ? 'ítem' : 'ítems'}
                </span>
                {g.ownerId === u.id && <i>Dueño</i>}
              </em>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
}

export default UserDetail;
