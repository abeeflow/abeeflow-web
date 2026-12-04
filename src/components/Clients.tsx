import { useLanguage } from '../i18n/LanguageContext';
import './Clients.css';

interface Client {
  name: string;
  url?: string;
}

// Nombres comerciales tal como los escribe cada empresa. Se muestran como
// texto, todos con el mismo estilo: no hay logotipos con permiso de uso.
const clients: Client[] = [
  { name: 'Mynos.ai', url: 'https://www.mynos.ai/' },
  { name: 'SFA Inversiones' },
  { name: 'RecruitAI Systems' },
  { name: 'HRS Consulting' },
  { name: 'LOZARQ Estudio', url: 'https://lozarqestudio.com' },
  { name: 'Jardín San José', url: 'https://guarderiajardinsanjose.com' },
];

const Clients = () => {
  const { t } = useLanguage();

  return (
    <section id="clientes" className="clients-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t.clients.title}</h2>
          <p className="section-subtitle">{t.clients.subtitle}</p>
        </div>
        <ul className="clients-list">
          {clients.map((client) => (
            <li key={client.name} className="clients-item">
              {client.url ? (
                <a href={client.url} target="_blank" rel="noopener noreferrer" className="clients-name">
                  {client.name}
                  <span className="sr-only"> {t.contact.newTab}</span>
                </a>
              ) : (
                <span className="clients-name">{client.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Clients;
