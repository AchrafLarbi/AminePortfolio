/* eslint-disable react/prop-types */
import { useState } from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import { email, phone, whatsappUrl } from "../data/site";
import { Arrow } from "./ui/Arrow";
import Photo from "./ui/Photo";

function Field({ id, label, error, registration, as: Tag = "input", className = "", ...props }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label !text-[11px] text-[#121211]">
        {label}
      </label>
      <Tag
        id={id}
        className="field"
        aria-required="true"
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-erreur` : undefined}
        {...registration}
        {...props}
      />
      {error && (
        <p id={`${id}-erreur`} role="alert" className="mt-2 text-sm text-[#96281b]">
          {error.message}
        </p>
      )}
    </div>
  );
}

export default function FeedbackForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
  const [result, setResult] = useState(null);

  const onSubmit = async (data) => {
    setResult(null);
    const whatsapp = whatsappUrl(
      `Bonjour Amine, je suis ${data.prenom.trim()} ${data.nom.trim()}. Je vous écris depuis votre site :\n\n${data.feedback.trim().slice(0, 1200)}`,
    );
    try {
      const response = await emailjs.send(
        "service_2aae9es",
        "template_i3tkzlq",
        {
          to_name: "Houari",
          from_name: `${data.prenom} ${data.nom}`,
          from_email: data.email,
          phone: data.telephone,
          message: data.feedback,
        },
        { publicKey: "en6CyaTB3AS6Vy8W9" },
      );
      if (response.status !== 200) throw new Error(`Status ${response.status}`);
      setResult({ ok: true, whatsapp });
      reset();
    } catch (error) {
      setResult({
        ok: false,
        detail: error?.text || error?.message || "Erreur inconnue",
        whatsapp,
      });
    }
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-titre"
      className="bg-mist pb-[54px] pt-[45px] tab:py-[clamp(54px,4.6vw,78px)]"
    >
      <div className="mx-auto w-[86vw] tab:w-[min(88vw,850px)]">
        <div className="grid items-center gap-[30px] text-center tab:grid-cols-[328fr_427fr] tab:gap-[min(7vw,95px)] tab:text-left">
          <Photo
            id="06254"
            focus="42% 50%"
            sizes="(min-width: 681px) 500px, 130vw"
            className="aspect-square w-full object-cover"
          />
          <div>
            <p className="label text-[#121211]">Contact</p>
            <h2 id="contact-titre" className="title title-lg mb-3 mt-3">
              Votre <em>mariage</em>
            </h2>
            <p className="text mx-auto !text-base tab:mx-0">
              Une question, un projet&nbsp;? Écrivez-moi.
            </p>
            <p className="mt-5 flex flex-col items-center gap-3 tab:items-start">
              <a href={phone.href} className="text-link !text-base">
                {phone.label}
              </a>
              <a href={`mailto:${email}`} className="text-link !text-base">
                {email}
              </a>
            </p>
          </div>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="mt-11 grid gap-x-[min(7vw,95px)] gap-y-7 tab:mt-[60px] tab:grid-cols-2"
        >
          <Field
            id="nom"
            label="Nom"
            autoComplete="family-name"
            error={errors.nom}
            registration={register("nom", { required: "Le nom est requis" })}
          />
          <Field
            id="prenom"
            label="Prénom"
            autoComplete="given-name"
            error={errors.prenom}
            registration={register("prenom", { required: "Le prénom est requis" })}
          />
          <Field
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            error={errors.email}
            registration={register("email", {
              required: "L'email est requis",
              pattern: { value: /\S+@\S+\.\S+/, message: "Email invalide" },
            })}
          />
          <Field
            id="telephone"
            label="Téléphone"
            type="tel"
            autoComplete="tel"
            error={errors.telephone}
            registration={register("telephone", { required: "Le téléphone est requis" })}
          />
          <Field
            id="feedback"
            label="Votre message"
            as="textarea"
            rows={4}
            className="tab:col-span-2"
            error={errors.feedback}
            registration={register("feedback", { required: "Le message est requis" })}
          />

          <div className="text-center tab:col-span-2 tab:text-left">
            <button type="submit" disabled={isSubmitting} className="btn disabled:opacity-60">
              {isSubmitting ? "Envoi en cours…" : "Envoyer"}
              {!isSubmitting && <Arrow />}
            </button>
            <div role="status" className="mt-5">
              {result?.ok && (
                <p>Message envoyé&nbsp;! Pour une réponse plus rapide&nbsp;:</p>
              )}
              {result && !result.ok && (
                <p className="text-[#96281b]">
                  Échec de l’envoi : {result.detail}. Vous pouvez aussi m’écrire à {email}.
                </p>
              )}
            </div>
            {result && (
              <a
                href={result.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mt-4 !border-ink bg-ink text-white hover:!bg-transparent hover:!text-ink"
              >
                Continuer sur WhatsApp
                <Arrow />
              </a>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
