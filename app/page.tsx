'use client';

import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  Heart, 
  FileText, 
  Mail, 
  Phone, 
  MapPin,
  Wind,
  Droplet,
  Users,
  Home,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { useState } from 'react';

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('Dziękujemy za wiadomość! Skontaktujemy się wkrótce.');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormStatus(''), 5000);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-green-50">
      
      {/* Header/Navigation */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Home className="w-8 h-8 text-green-600" />
              <h1 className="text-2xl font-bold text-green-800">Zielony Domek</h1>
            </div>
            <nav className="hidden md:flex gap-6">
              <a href="#problem" className="text-gray-700 hover:text-green-600 transition-colors">Problem</a>
              <a href="#petycja" className="text-gray-700 hover:text-green-600 transition-colors">Petycja</a>
              <a href="#zbiorka" className="text-gray-700 hover:text-green-600 transition-colors">Zbiórka</a>
              <a href="#kontakt" className="text-gray-700 hover:text-green-600 transition-colors">Kontakt</a>
            </nav>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="inline-block mb-6"
            >
              <AlertTriangle className="w-24 h-24 text-amber-500 mx-auto" />
            </motion.div>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Obroń <span className="text-green-600">Psarskie</span>
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Razem możemy powstrzymać budowę fermy kurczaków i chronić nasze środowisko
            </p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <motion.a
                href="#petycja"
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition-colors shadow-lg"
              >
                <FileText className="w-5 h-5" />
                Podpisz Petycję
              </motion.a>
              
              <motion.a
                href="#zbiorka"
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 bg-amber-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-amber-600 transition-colors shadow-lg"
              >
                <Heart className="w-5 h-5" />
                Wesprzyj Zbiórkę
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Jakie Problemy Przyniesie Ferma?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Budowa fermy kurczaków w Psarskich będzie miała katastrofalne skutki dla naszej społeczności
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Wind,
                title: "Zanieczyszczenie Powietrza",
                description: "Ferma będzie emitować szkodliwe gazy, w tym amoniak i siarkowodór, pogarszając jakość powietrza w okolicy.",
                color: "blue"
              },
              {
                icon: Droplet,
                title: "Skażenie Wód Gruntowych",
                description: "Odchody zwierzęce mogą przedostawać się do wód gruntowych, zagrażając źródłom wody pitnej.",
                color: "cyan"
              },
              {
                icon: AlertTriangle,
                title: "Uciążliwy Zapach",
                description: "Nieznośny smród będzie uniemożliwiał normalne życie mieszkańcom w promieniu kilku kilometrów.",
                color: "amber"
              },
              {
                icon: Users,
                title: "Spadek Wartości Nieruchomości",
                description: "Obecność fermy drastycznie obniży wartość domów i działek w okolicy.",
                color: "red"
              },
              {
                icon: Heart,
                title: "Zagrożenie dla Zdrowia",
                description: "Zwiększone ryzyko chorób układu oddechowego i alergii, szczególnie u dzieci i osób starszych.",
                color: "pink"
              },
              {
                icon: Home,
                title: "Zniszczenie Spokoju",
                description: "Hałas, ruch ciężkich pojazdów i całodobowa działalność fermy zakłócą spokój mieszkańców.",
                color: "purple"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`bg-gradient-to-br from-${item.color}-50 to-white p-8 rounded-2xl shadow-lg border border-${item.color}-100`}
              >
                <item.icon className={`w-12 h-12 text-${item.color}-600 mb-4`} />
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Petition Section */}
      <section id="petycja" className="py-20 bg-gradient-to-br from-green-100 to-emerald-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12"
          >
            <div className="text-center mb-8">
              <FileText className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Podpisz Petycję
              </h2>
              <p className="text-lg text-gray-600">
                Twój podpis ma znaczenie! Im więcej głosów, tym większa szansa na zatrzymanie budowy fermy.
              </p>
            </div>

            <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded-lg mb-8">
              <h3 className="font-bold text-lg text-gray-900 mb-2">Każdy podpis to krok w dobrą stronę</h3>
              <p className="text-gray-700">
                Dołącz do setek mieszkańców Psarskich i okolic, którzy sprzeciwiają się budowie fermy kurczaków.
                Razem możemy wpłynąć na decyzję władz i chronić nasze środowisko.
              </p>
            </div>

            <motion.a
              href="https://example.com/petycja"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-3 w-full bg-green-600 text-white px-8 py-5 rounded-xl text-xl font-bold hover:bg-green-700 transition-colors shadow-lg"
            >
              <FileText className="w-6 h-6" />
              Przejdź do Petycji
              <ExternalLink className="w-5 h-5" />
            </motion.a>

            <p className="text-center text-sm text-gray-500 mt-4">
              Petycja zostanie przekazana odpowiednim organom władzy lokalnej
            </p>
          </motion.div>
        </div>
      </section>

      {/* Fundraising Section */}
      <section id="zbiorka" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl p-8 sm:p-12"
          >
            <div className="text-center mb-8">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Heart className="w-16 h-16 text-amber-600 mx-auto mb-4" />
              </motion.div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Wesprzyj Naszą Walkę
              </h2>
              <p className="text-lg text-gray-600">
                Środki ze zbiórki przeznaczone są na opłaty prawne, ekspertyzy środowiskowe i kampanię informacyjną.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 mb-8 shadow-inner">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-700 font-medium">Zebrano:</span>
                <span className="text-2xl font-bold text-green-600">12,450 zł</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "62%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 h-4 rounded-full"
                />
              </div>
              <p className="text-sm text-gray-600 text-right">Cel: 20,000 zł</p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-white p-4 rounded-lg text-center shadow-sm">
                <div className="text-2xl font-bold text-gray-900">350+</div>
                <div className="text-sm text-gray-600">Wspierających</div>
              </div>
              <div className="bg-white p-4 rounded-lg text-center shadow-sm">
                <div className="text-2xl font-bold text-gray-900">62%</div>
                <div className="text-sm text-gray-600">Postęp</div>
              </div>
              <div className="bg-white p-4 rounded-lg text-center shadow-sm">
                <div className="text-2xl font-bold text-gray-900">15</div>
                <div className="text-sm text-gray-600">Dni zostało</div>
              </div>
            </div>

            <motion.a
              href="https://example.com/zbiorka"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-3 w-full bg-amber-500 text-white px-8 py-5 rounded-xl text-xl font-bold hover:bg-amber-600 transition-colors shadow-lg"
            >
              <Heart className="w-6 h-6" />
              Wspomóż Zbiórkę
              <ArrowRight className="w-5 h-5" />
            </motion.a>

            <p className="text-center text-sm text-gray-600 mt-4">
              Każda złotówka przybliża nas do zwycięstwa. Dziękujemy za Wasze wsparcie!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontakt" className="py-20 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <Mail className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Skontaktuj się z Nami
              </h2>
              <p className="text-lg text-gray-600">
                Masz pytania? Chcesz pomóc? Napisz do nas!
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Imię i Nazwisko
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    placeholder="Jan Kowalski"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Adres Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    placeholder="jan.kowalski@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Wiadomość
                  </label>
                  <textarea
                    id="message"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
                    placeholder="Twoja wiadomość..."
                  />
                </div>

                {formStatus && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg"
                  >
                    {formStatus}
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-green-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-700 transition-colors shadow-lg flex items-center justify-center gap-2"
                >
                  <Mail className="w-5 h-5" />
                  Wyślij Wiadomość
                </motion.button>
              </form>

              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
                  Inne Sposoby Kontaktu
                </h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">Telefon</div>
                      <a href="tel:+48123456789" className="text-gray-600 hover:text-green-600">
                        +48 123 456 789
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">Email</div>
                      <a href="mailto:kontakt@zielonydomek.pl" className="text-gray-600 hover:text-green-600">
                        kontakt@zielonydomek.pl
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 sm:col-span-2">
                    <MapPin className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-medium text-gray-900">Adres</div>
                      <p className="text-gray-600">Psarskie, woj. X</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Home className="w-8 h-8 text-green-500" />
              <h3 className="text-2xl font-bold">Zielony Domek</h3>
            </div>
            <p className="text-gray-400 mb-6">
              Razem chronimy Psarskie i nasze środowisko
            </p>
            <div className="border-t border-gray-800 pt-6">
              <p className="text-sm text-gray-500">
                © 2026 Stowarzyszenie Zielony Domek. Wszystkie prawa zastrzeżone.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}