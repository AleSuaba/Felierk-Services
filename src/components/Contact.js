import React, { useState } from 'react';
import './Contact.css';
import { db } from '../firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';

function Contact() {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    telefono: '',
    servicio: '',
    mensaje: ''
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const getServiceLabel = (value) => {
    const services = {
      'desarrollo-web': 'Desarrollo de páginas web / sitios web',
      'sistemas-operativos': 'Instalación de sistemas operativos',
      'soporte-remoto': 'Servicio técnico remoto',
      'automatizacion-excel': 'Automatización de inventarios y puntos de venta',
      'sistema-tickets': 'Sistema de tickets',
      procesos: 'Planeación y organización de procesos',
      presentaciones: 'Diseño de presentaciones profesionales',
      videovigilancia: 'Instalación de cámaras de videovigilancia',
      accesos: 'Configuración de accesos y control de usuarios',
      telefonia: 'Telefonía analógica e IP'
    };

    return services[value] || value;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage('');

    try {
      await addDoc(collection(db, 'solicitudes_contacto'), {
        nombre: formData.nombre,
        correo: formData.correo,
        telefono: formData.telefono,
        servicio: formData.servicio,
        mensaje: formData.mensaje,
        createdAt: serverTimestamp()
      });

      const whatsappMessage = `
Hola, quiero solicitar información sobre un servicio de FELIERK Services.

Nombre: ${formData.nombre}
Correo: ${formData.correo}
Teléfono: ${formData.telefono || 'No proporcionado'}
Servicio de interés: ${getServiceLabel(formData.servicio)}
Mensaje: ${formData.mensaje}
      `.trim();

      const whatsappNumber = '524464793067';
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

      setStatusMessage('Enviando. Te redirigirá a WhatsApp.');

      setTimeout(() => {
        window.location.href = whatsappUrl;
      }, 600);

    } catch (error) {
      console.error('Error al guardar en Firebase:', error);
      setStatusMessage('Hubo un error al enviar la solicitud. Intenta de nuevo.');
      setLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      {statusMessage && (
        <div className="contact-toast">
          <div className="contact-toast-icon">✓</div>

          <div className="contact-toast-content">
            <span className="contact-toast-title">FELIERK Services</span>
            <span className="contact-toast-text">{statusMessage}</span>
          </div>
        </div>
      )}

      <div className="contact-container">
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-info-card">
              <span className="contact-eyebrow">Contacto</span>

              <h2 className="contact-title">Hablemos de tu proyecto o necesidad</h2>

              <p className="contact-intro">
                Cuéntanos qué servicio necesitas y te ayudamos a encontrar una solución clara,
                funcional y profesional.
              </p>

              <p className="contact-direct-text">
                Atención inmediata mediante WhatsApp al enviar el formulario.
              </p>

              <div className="contact-divider"></div>

              <div className="contact-data">
                <p>
                  <strong>Correo electrónico:</strong>
                  <span>felierk.services@gmail.com</span>
                </p>

                <p>
                  <strong>Teléfono:</strong>
                  <span>+52 446 479 3067</span>
                </p>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="nombre">Nombre</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  placeholder="Tu nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="correo">Correo electrónico</label>
                  <input
                    type="email"
                    id="correo"
                    name="correo"
                    placeholder="tunombre@correo.com"
                    value={formData.correo}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="telefono">Teléfono</label>
                  <input
                    type="tel"
                    id="telefono"
                    name="telefono"
                    placeholder="Tu número de contacto"
                    value={formData.telefono}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group service-group">
                <label htmlFor="servicio">Servicio de interés</label>
                <div className="select-wrapper">
                  <select
                    id="servicio"
                    name="servicio"
                    value={formData.servicio}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="desarrollo-web">Desarrollo de páginas web / sitios web</option>
                    <option value="sistemas-operativos">Instalación de sistemas operativos</option>
                    <option value="soporte-remoto">Servicio técnico remoto</option>
                    <option value="automatizacion-excel">Automatización de inventarios y puntos de venta</option>
                    <option value="sistema-tickets">Sistema de tickets</option>
                    <option value="procesos">Planeación y organización de procesos</option>
                    <option value="presentaciones">Diseño de presentaciones profesionales</option>
                    <option value="videovigilancia">Instalación de cámaras de videovigilancia</option>
                    <option value="accesos">Configuración de accesos y control de usuarios</option>
                    <option value="telefonia">Telefonía analógica e IP</option>
                  </select>
                  <span className="select-icon">▾</span>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="mensaje">Mensaje</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows="5"
                  placeholder="Cuéntanos brevemente qué necesitas"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-btn" disabled={loading}>
                {loading ? 'Enviando...' : 'Enviar solicitud'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;