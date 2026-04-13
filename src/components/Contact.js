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

      setStatusMessage('Solicitud enviada correctamente.');
      setFormData({
        nombre: '',
        correo: '',
        telefono: '',
        servicio: '',
        mensaje: ''
      });
    } catch (error) {
      console.error('Error al guardar en Firebase:', error);
      setStatusMessage('Hubo un error al enviar la solicitud. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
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

              <div className="contact-divider"></div>

              <h3>Modalidad</h3>

              <p>
                Brindamos atención en línea y en sitio según el tipo de servicio,
                el alcance del proyecto y las necesidades específicas de cada cliente.
              </p>

              <ul className="contact-info-list">
                <li>Atención remota para soporte, automatización y gestión</li>
                <li>Atención en sitio para instalaciones y configuraciones técnicas</li>
                <li>Seguimiento personalizado según el servicio solicitado</li>
              </ul>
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
                    <option value="automatizacion-excel">Automatización de inventarios en Excel</option>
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

              {statusMessage && (
                <p className="contact-status-message">{statusMessage}</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;