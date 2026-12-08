import { useState, FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO, SERVICES, buildWhatsAppUrl } from '../data/clinicData';

interface FormErrors {
  name?: string;
  phone?: string;
  procedure?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState<'Petrolina' | 'Caruaru'>('Petrolina');
  const [procedure, setProcedure] = useState(SERVICES[0].title);
  const [preferredTime, setPreferredTime] = useState('Manhã (09h às 12h)');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const formatPhoneInput = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const cleanName = name.trim();
    const cleanDigits = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      nextErrors.name = 'Informe seu nome completo.';
    }
    if (cleanDigits.length < 10 || cleanDigits.length > 11) {
      nextErrors.phone = 'Informe um WhatsApp válido com DDD (ex: 87 98126-1546).';
    }
    if (!procedure) {
      nextErrors.procedure = 'Selecione um procedimento de interesse.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const composedMessage = [
      `Olá! Gostaria de agendar uma avaliação com a Dra. Raphaella Rodrigues.`,
      `Nome: ${name.trim()}`,
      `WhatsApp: ${phone.trim()}`,
      `Cidade de atendimento: ${city}`,
      `Procedimento de interesse: ${procedure}`,
      `Preferência de horário: ${preferredTime}`,
      message.trim() ? `Observações: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedUrl(buildWhatsAppUrl(composedMessage));
  };

  const handleReset = () => {
    setSubmittedUrl(null);
    setName('');
    setPhone('');
    setMessage('');
    setErrors({});
  };

  return (
    <section
      id="contato"
      className="py-16 lg:py-24 bg-[#09090b]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Clinic Coordinates & Direct WhatsApp Conversion */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-mono text-zinc-500 tracking-wide mb-2">
                Agendamento · {CLINIC_INFO.cities}
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                Reserve sua avaliação em Petrolina ou Caruaru.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mt-4">
                Preencha o pré-agendamento ao lado selecionando sua cidade para iniciar seu atendimento com os dados já estruturados no WhatsApp oficial, ou clique no botão direto abaixo.
              </p>
            </div>

            <div className="border-y border-zinc-800 divide-y divide-zinc-800">
              <div className="py-4 flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-zinc-400 mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-zinc-500">Cidades & Endereço</p>
                  <p className="text-sm font-medium text-white mt-0.5">
                    Atendimento em {CLINIC_INFO.cities} · {CLINIC_INFO.address}
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-zinc-400 mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-zinc-500">WhatsApp Oficial</p>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-white hover:underline tabular-nums mt-0.5 inline-block"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <ShieldCheck className="w-4 h-4 text-zinc-400 mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-zinc-500">Especialista Responsável</p>
                  <p className="text-sm font-medium text-white mt-0.5">
                    Dra. Raphaella Rodrigues · {CLINIC_INFO.coren}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(
                'Olá! Quero consultar disponibilidade de agenda em Petrolina ou Caruaru.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-[#09090b] bg-white rounded-lg hover:bg-zinc-200 transition-colors whitespace-nowrap"
            >
              <span>Conversar Agora pelo WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
            </a>
          </div>

          {/* Lead Capture Form */}
          <div className="lg:col-span-7 bg-[#111114] border border-zinc-800 rounded-2xl p-6 sm:p-8 lg:p-10">
            {submittedUrl ? (
              <div className="py-6 space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-white shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                      Solicitação preparada com sucesso
                    </h3>
                    <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                      Seus dados foram validados para <strong className="text-white">{procedure}</strong> em <strong className="text-white">{city}</strong> ({preferredTime}). Conclua o envio em um clique no WhatsApp oficial.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#09090b] border border-zinc-800 text-xs text-zinc-400 space-y-1">
                  <p>
                    <span className="text-zinc-500">Paciente:</span>{' '}
                    <span className="text-zinc-200">{name}</span>
                  </p>
                  <p>
                    <span className="text-zinc-500">WhatsApp:</span>{' '}
                    <span className="text-zinc-200 tabular-nums">{phone}</span>
                  </p>
                  <p>
                    <span className="text-zinc-500">Cidade:</span>{' '}
                    <span className="text-zinc-200">{city}</span>
                  </p>
                  <p>
                    <span className="text-zinc-500">Procedimento:</span>{' '}
                    <span className="text-zinc-200">{procedure}</span>
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#09090b] bg-white rounded-lg hover:bg-zinc-200 transition-colors"
                  >
                    <span>Enviar Mensagem no WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-3.5 text-sm font-medium text-zinc-300 border border-zinc-800 rounded-lg hover:text-white hover:border-zinc-600 transition-colors"
                  >
                    Nova Solicitação
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Pré-Agendamento Rápido
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      Escolha sua cidade e envie seus dados direto para o WhatsApp.
                    </p>
                  </div>

                  {/* City Segmented Switch */}
                  <div
                    role="radiogroup"
                    aria-label="Cidade de atendimento"
                    className="inline-flex items-center gap-1 p-1 bg-[#09090b] border border-zinc-800 rounded-lg self-start"
                  >
                    {(['Petrolina', 'Caruaru'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={city === option}
                        onClick={() => setCity(option)}
                        className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          city === option
                            ? 'bg-white text-[#09090b]'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      Nome Completo
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Ex: Juliana Mendes"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-4 py-3 text-sm text-white bg-[#09090b] border border-zinc-800 rounded-lg placeholder:text-zinc-600 focus:outline-none focus:border-white transition-colors"
                    />
                    {errors.name && (
                      <p className="text-xs text-rose-400 mt-1.5" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      Telefone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(formatPhoneInput(e.target.value));
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="(87) 98126-1546"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full px-4 py-3 text-sm text-white bg-[#09090b] border border-zinc-800 rounded-lg placeholder:text-zinc-600 tabular-nums focus:outline-none focus:border-white transition-colors"
                    />
                    {errors.phone && (
                      <p className="text-xs text-rose-400 mt-1.5" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-procedure"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      Procedimento de Interesse
                    </label>
                    <select
                      id="contact-procedure"
                      value={procedure}
                      onChange={(e) => setProcedure(e.target.value)}
                      className="w-full px-4 py-3 text-sm text-white bg-[#09090b] border border-zinc-800 rounded-lg focus:outline-none focus:border-white transition-colors"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Avaliação Completa Personalizada">
                        Avaliação Completa Personalizada
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-shift"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      Melhor Período
                    </label>
                    <select
                      id="contact-shift"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-4 py-3 text-sm text-white bg-[#09090b] border border-zinc-800 rounded-lg focus:outline-none focus:border-white transition-colors"
                    >
                      <option value="Manhã (09h às 12h)">Manhã (09h às 12h)</option>
                      <option value="Tarde (13h às 17h)">Tarde (13h às 17h)</option>
                      <option value="Final da Tarde (17h às 19h)">
                        Final da Tarde (17h às 19h)
                      </option>
                      <option value="Sábado (09h às 14h)">Sábado (09h às 14h)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-medium text-zinc-300 mb-2"
                  >
                    Objetivo ou Observação (Opcional)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Conte brevemente o que gostaria de realçar ou sua disponibilidade."
                    className="w-full px-4 py-3 text-sm text-white bg-[#09090b] border border-zinc-800 rounded-lg placeholder:text-zinc-600 focus:outline-none focus:border-white transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-zinc-500">
                    Atendimento via WhatsApp {CLINIC_INFO.phoneDisplay}.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#09090b] bg-white rounded-lg hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Confirmar e Ir para WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
