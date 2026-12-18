import { useState } from 'react';

function Photo({ m, grande }) {
  const [fallo, setFallo] = useState(false);
  const clase = grande ? ' grande' : '';
  if (m.photoURL && !fallo) {
    return (
      <img
        className={`ap-foto${clase}`}
        src={m.photoURL}
        alt=''
        referrerPolicy='no-referrer'
        onError={() => setFallo(true)}
      />
    );
  }
  return (
    <span className={`ap-avatar${clase}`}>
      {(m.name || '?').charAt(0).toUpperCase()}
    </span>
  );
}

export default Photo;
