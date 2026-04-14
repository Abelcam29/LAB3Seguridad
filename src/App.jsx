import { useMemo, useState } from 'react';
import CryptoJS from 'crypto-js';

const SECRET_KEY = 'lab3-seguridad-key';

function App() {
  const [password, setPassword] = useState('');
  const [encryptedValue, setEncryptedValue] = useState('');
  const [decryptedValue, setDecryptedValue] = useState('');

  const isEncryptDisabled = useMemo(() => password.trim() === '', [password]);
  const isDecryptDisabled = useMemo(() => encryptedValue.trim() === '', [encryptedValue]);

  const handleEncrypt = () => {
    const encrypted = CryptoJS.AES.encrypt(password, SECRET_KEY).toString();
    setEncryptedValue(encrypted);
    setDecryptedValue('');
  };

  const handleDecrypt = () => {
    try {
      const bytes = CryptoJS.AES.decrypt(encryptedValue, SECRET_KEY);
      const original = bytes.toString(CryptoJS.enc.Utf8);
      setDecryptedValue(original || 'No se pudo descifrar. Revisa el texto cifrado.');
    } catch {
      setDecryptedValue('Texto cifrado invalido.');
    }
  };

  return (
    <main className="page">
      <section className="card">
        <h1>Lab 3 seguridad</h1>
        <p className="subtitle">Cifrado y descifrado de password para login</p>

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="Escribe la password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <div className="actions">
          <button type="button" onClick={handleEncrypt} disabled={isEncryptDisabled}>
            Cifrar
          </button>
          <button type="button" onClick={handleDecrypt} disabled={isDecryptDisabled}>
            Descifrar
          </button>
        </div>

        <div className="result">
          <h2>Texto cifrado</h2>
          <p>{encryptedValue || 'Aun no hay resultado cifrado.'}</p>
        </div>

        <div className="result">
          <h2>Texto descifrado</h2>
          <p>{decryptedValue || 'Aun no hay resultado descifrado.'}</p>
        </div>
      </section>
    </main>
  );
}

export default App;
