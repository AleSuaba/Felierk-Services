import React, { useEffect, useState } from 'react';
import './coment.css';
import { db } from '../firebase';
import {
  addDoc,
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  where
} from 'firebase/firestore';

function Coment() {
  const CODIGOS_VALIDOS = [
    'FLK-8QX21A', 'FLK-P7M93D', 'FLK-R2K81Z', 'FLK-N5B74T', 'FLK-X9L62Q',
    'FLK-W4D81M', 'FLK-H3R59Y', 'FLK-C7F12K', 'FLK-J8P63N', 'FLK-T4V91A',
    'FLK-K5M72D', 'FLK-L2X83Q', 'FLK-Z8N41P', 'FLK-B7C92M', 'FLK-V6D31T',
    'FLK-F2Q84L', 'FLK-A9K57X', 'FLK-R3M68P', 'FLK-U5T21N', 'FLK-Y7W49D',
    'FLK-E1P63K', 'FLK-G4R82A', 'FLK-I8N35Q', 'FLK-M6V29T', 'FLK-O3D74L',
    'FLK-Q9X12P', 'FLK-S5B81M', 'FLK-T2K67A', 'FLK-U8F93N', 'FLK-W1R54Q',
    'FLK-X7M32D', 'FLK-Y4N85P', 'FLK-Z6T29K', 'FLK-A3V71L', 'FLK-B8Q42M',
    'FLK-C5D96T', 'FLK-D2P83A', 'FLK-E7X15N', 'FLK-F4K62Q', 'FLK-G9R38L',
    'FLK-H6M21P', 'FLK-I3N74D', 'FLK-J8T52A', 'FLK-K4V91Q', 'FLK-L7B36M',
    'FLK-M2D85N', 'FLK-N9P41T', 'FLK-O5X63A', 'FLK-P1K72L', 'FLK-Q8R54D',
    'FLK-R4M92P', 'FLK-S7N25Q', 'FLK-T3T81A', 'FLK-U6V47L', 'FLK-V2B93M',
    'FLK-W9D14N', 'FLK-X5P82T', 'FLK-Y1X63Q', 'FLK-Z7K24A', 'FLK-A4R95L',
    'FLK-B6M31D', 'FLK-C2N84P', 'FLK-D9T57A', 'FLK-E5V12Q', 'FLK-F1B73L',
    'FLK-G8D46M', 'FLK-H4P91N', 'FLK-I7X35T', 'FLK-J3K82A', 'FLK-K9R14Q',
    'FLK-L5M63P', 'FLK-M1N72D', 'FLK-N8T45A', 'FLK-O4V93L', 'FLK-P7B21M',
    'FLK-Q3D84N', 'FLK-R9P56T', 'FLK-S6X12A', 'FLK-T2K75Q', 'FLK-U8R34L',
    'FLK-V4M91P', 'FLK-W7N26D', 'FLK-X3T85A', 'FLK-Y9V42L', 'FLK-Z5B71M',
    'FLK-A1D93N', 'FLK-B8P24T', 'FLK-C4X86A', 'FLK-D7K53Q', 'FLK-E2R14L',
    'FLK-F9M72P', 'FLK-G5N31D', 'FLK-H1T84A', 'FLK-I8V26L', 'FLK-J4B95M',
    'FLK-K7D12N', 'FLK-L3P63T', 'FLK-M9X45A', 'FLK-N6K81Q', 'FLK-O2R57L',
    'FLK-11111'
  ];

  const [opiniones, setOpiniones] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [formOpen, setFormOpen] = useState(false);

  const [formData, setFormData] = useState({
    nombre: '',
    anonimo: false,
    servicio: '',
    calificacion: 5,
    comentario: '',
    codigo: ''
  });

  const servicios = {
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

  const opinionesBase = [
    {
      nombre: 'Cliente anónimo',
      servicioLabel: 'Automatización de inventarios y puntos de venta',
      calificacion: 5,
      comentario: 'El servicio ayudó a organizar mejor la información y reducir tiempos de captura.'
    },
    {
      nombre: 'Cliente anónimo',
      servicioLabel: 'Desarrollo de páginas web / sitios web',
      calificacion: 5,
      comentario: 'La atención fue clara, profesional y con buen seguimiento durante el proyecto.'
    },
    {
      nombre: 'Cliente anónimo',
      servicioLabel: 'Servicio técnico remoto',
      calificacion: 5,
      comentario: 'Recibimos apoyo rápido y una solución funcional para continuar con la operación.'
    }
  ];

  useEffect(() => {
    const cargarOpiniones = async () => {
      try {
        const opinionesRef = collection(db, 'opiniones_felierk_clientes');
        const q = query(opinionesRef, orderBy('createdAt', 'desc'), limit(8));
        const snapshot = await getDocs(q);

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));

        setOpiniones(data);
      } catch (error) {
        console.error('Error al cargar opiniones:', error);
        setOpiniones([]);
      }
    };

    cargarOpiniones();
  }, []);

  useEffect(() => {
    const updateCards = () => {
      if (window.innerWidth <= 768) {
        setCardsPerView(1);
      } else if (window.innerWidth <= 1100) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    updateCards();
    window.addEventListener('resize', updateCards);

    return () => window.removeEventListener('resize', updateCards);
  }, []);

  const opinionesMostrar = opiniones.length > 0 ? opiniones : opinionesBase;
  const maxIndex = Math.max(opinionesMostrar.length - cardsPerView, 0);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(0);
    }
  }, [currentIndex, maxIndex]);

  useEffect(() => {
    if (opinionesMostrar.length <= cardsPerView) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5600);

    return () => clearInterval(interval);
  }, [opinionesMostrar.length, cardsPerView, maxIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleRating = (rating) => {
    setFormData((prev) => ({
      ...prev,
      calificacion: rating
    }));
  };

  const limpiarFormulario = () => {
    setFormData({
      nombre: '',
      anonimo: false,
      servicio: '',
      calificacion: 5,
      comentario: '',
      codigo: ''
    });
  };

  const setErrorStatus = (message) => {
    setStatusType('error');
    setStatusMessage(message);
  };

  const setSuccessStatus = (message) => {
    setStatusType('success');
    setStatusMessage(message);
  };

  const closeForm = () => {
    setFormOpen(false);
    setStatusMessage('');
    setStatusType('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage('');
    setStatusType('');

    try {
      const codigoNormalizado = formData.codigo.trim().toUpperCase();

      if (!CODIGOS_VALIDOS.includes(codigoNormalizado)) {
        setErrorStatus('El código ingresado no es válido.');
        setLoading(false);
        return;
      }

      const opinionesRef = collection(db, 'opiniones_felierk_clientes');
      const codigoUsadoQuery = query(
        opinionesRef,
        where('codigo', '==', codigoNormalizado)
      );

      const codigoUsadoSnapshot = await getDocs(codigoUsadoQuery);

      if (!codigoUsadoSnapshot.empty) {
        setErrorStatus('Este código ya fue utilizado anteriormente.');
        setLoading(false);
        return;
      }

      const opinion = {
        nombre: formData.anonimo ? 'Cliente anónimo' : formData.nombre,
        anonimo: formData.anonimo,
        servicio: formData.servicio,
        servicioLabel: servicios[formData.servicio],
        calificacion: Number(formData.calificacion),
        comentario: formData.comentario,
        codigo: codigoNormalizado,
        createdAt: serverTimestamp()
      };

      const docRef = await addDoc(collection(db, 'opiniones_felierk_clientes'), opinion);

      setOpiniones((prev) => [{ id: docRef.id, ...opinion }, ...prev]);
      setCurrentIndex(0);
      limpiarFormulario();
      setSuccessStatus('Opinión registrada correctamente. ¡Gracias!');
    } catch (error) {
      console.error('Error al registrar opinión:', error);
      setErrorStatus('No se pudo registrar la opinión. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="coment-section" id="opiniones">
      <div className="coment-container">
        <div className="coment-header">
          <span className="coment-eyebrow">Experiencias de clientes</span>
          <h2 className="coment-title">Opiniones que reflejan nuestro compromiso</h2>
          <p className="coment-intro">
            Comentarios compartidos por clientes que han utilizado nuestros servicios
            tecnológicos, técnicos y administrativos.
          </p>
        </div>

        <div className="coment-layout-full">
          <div className="coment-left">
            <button className="coment-arrow coment-arrow-left" onClick={prevSlide} aria-label="Anterior">
              ‹
            </button>

            <div className="coment-carousel">
              <div
                className="coment-track"
                style={{
                  transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`
                }}
              >
                {opinionesMostrar.map((item, index) => (
                  <article
                    className="coment-card"
                    key={item.id || index}
                    style={{ flex: `0 0 ${100 / cardsPerView}%` }}
                  >
                    <div className="coment-card-inner">
                      <div className="coment-stars">
                        {'★'.repeat(item.calificacion || 5)}
                      </div>

                      <p className="coment-text">“{item.comentario}”</p>

                      <div className="coment-meta">
                        <span>{item.nombre || 'Cliente anónimo'}</span>
                        <small>{item.servicioLabel}</small>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <button className="coment-arrow coment-arrow-right" onClick={nextSlide} aria-label="Siguiente">
              ›
            </button>

            <div className="coment-bottom">
              <div className="coment-dots">
                {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                  <button
                    key={index}
                    className={`coment-dot ${currentIndex === index ? 'active' : ''}`}
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Ver grupo ${index + 1}`}
                  ></button>
                ))}
              </div>

              <button className="coment-open-form-btn" onClick={() => setFormOpen(true)}>
                Compartir tu experiencia
              </button>
            </div>
          </div>
        </div>
      </div>

      {formOpen && (
        <div className="coment-modal-overlay">
          <div className="coment-modal">
            <button className="coment-modal-close" onClick={closeForm} aria-label="Cerrar">
              ×
            </button>

            <div className="coment-form-info">
              <span className="coment-form-eyebrow">Comparte tu experiencia</span>
              <p>
                Ingresa tu código de validación para compartir una opinión real sobre el servicio recibido.
              </p>
            </div>

            <form className="coment-form" onSubmit={handleSubmit}>
              <div className="coment-row coment-row-two">
                <div className="coment-form-group">
                  <label>Nombre</label>
                  <input
                    type="text"
                    name="nombre"
                    placeholder="Tu nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    disabled={formData.anonimo}
                    required={!formData.anonimo}
                  />
                </div>

                <div className="coment-form-group">
                  <label>Código de validación</label>
                  <input
                    type="text"
                    name="codigo"
                    placeholder="DCW-8SX22C"
                    value={formData.codigo}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <label className="coment-check">
                <input
                  type="checkbox"
                  name="anonimo"
                  checked={formData.anonimo}
                  onChange={handleChange}
                />
                Publicar como anónimo
              </label>

              <div className="coment-form-group">
                <label>Servicio solicitado</label>
                <select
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
              </div>

              <div className="coment-row coment-rating-comment-row">
                <div className="coment-form-group coment-rating-group">
                  <label>Calificación</label>
                  <div className="coment-rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        className={star <= formData.calificacion ? 'active' : ''}
                        onClick={() => handleRating(star)}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div className="coment-form-group coment-comment-group">
                  <label>Comentario breve</label>
                  <textarea
                    name="comentario"
                    placeholder="Escribe tu experiencia (máx. 150 caracteres)"
                    value={formData.comentario}
                    onChange={handleChange}
                    maxLength="150"
                    required
                  ></textarea>
                  <small>{formData.comentario.length}/150</small>
                </div>
              </div>

              <button type="submit" className="coment-btn" disabled={loading}>
                {loading ? 'Registrando...' : 'Enviar opinión'}
              </button>

              {statusMessage && (
                <p className={`coment-status ${statusType}`}>
                  <span>{statusType === 'success' ? '✓' : '×'}</span>
                  {statusMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default Coment;