"use client";

import Section from "@layouts/components/Section";
import config from "@config/config.json";
import useContactForm from "@lib/hooks/useContactForm";
import { telHref } from "@lib/utils/phone";
import { useEffect, useRef } from "react";
import { FaArrowRight, FaCheck } from "react-icons/fa6";

const Field = ({
  form,
  name,
  label,
  optional,
  as: Tag = "input",
  className = "",
  ...props
}) => {
  const id = `enquiry-${name}`;
  const error = form.errors[name];

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1 block text-base font-medium leading-snug text-gray-800"
      >
        {label}
        {optional ? (
          <span className="font-normal text-gray-500"> (optional)</span>
        ) : (
          <span aria-hidden="true" className="text-red-600">
            {" "}
            *
          </span>
        )}
      </label>
      <Tag
        id={id}
        name={name}
        value={form.formData[name]}
        onChange={form.handleChange}
        aria-required={!optional}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`block w-full rounded-lg border bg-gray-50 px-3.5 py-2 text-base text-gray-900 transition placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-4 ${
          error
            ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
            : "border-gray-300 hover:border-gray-400 focus:border-primary focus:ring-primary/15"
        }`}
        {...props}
      />
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1 text-sm font-medium leading-snug text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
};

const Success = ({ onReset }) => {
  const ref = useRef(null);
  useEffect(() => ref.current?.focus(), []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="flex h-full min-h-[360px] flex-col items-center justify-center text-center outline-none"
    >
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
        <FaCheck aria-hidden="true" size={34} />
      </span>
      <h3 className="mt-6 text-3xl font-semibold text-gray-900">
        Thanks, we&apos;ve got your enquiry
      </h3>
      <p className="mt-3 max-w-sm text-lg text-gray-600">
        We&apos;ve emailed you a confirmation and will be in touch soon.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-7 min-h-11 rounded-full border border-gray-300 px-6 py-1 text-base font-semibold text-primary transition hover:border-primary hover:bg-gray-50"
      >
        Send another enquiry
      </button>
    </div>
  );
};

// Enquiry form for the homepage and Contact page. Text comes from enquiry in the page's
// content file. serviceOptions adds the "What services do you need?" buttons, and children
// show above the form.
const EnquiryForm = ({
  enquiry,
  tone,
  requirePhone = true,
  serviceOptions = [],
  children,
}) => {
  const form = useContactForm({ requirePhone });
  if (!enquiry) return null;

  const { title, description, steps = [], button } = enquiry;
  const { phone } = config.contact_info;

  return (
    <Section tone={tone}>
      {children}
      <div
        id="enquiry"
        className="grid scroll-mt-28 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_12px_40px_rgba(36,50,106,0.1)] lg:grid-cols-[5fr_7fr]"
      >
        {/* Message, next steps and contact details */}
        <div className="relative isolate flex flex-col overflow-hidden bg-navy p-5 text-white md:p-7 lg:p-8">
          <div
            aria-hidden="true"
            className="absolute -bottom-40 -right-40 -z-10 h-[420px] w-[420px] rounded-full bg-secondary/30 blur-[110px]"
          />
          <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight text-white [text-wrap:balance] lg:text-4xl">
            {title}
          </h2>
          <p className="mt-2 text-base leading-normal text-white/80">
            {description}
          </p>

          <ol className="mt-5 grid gap-3 md:grid-cols-3 md:gap-5 lg:mt-6 lg:grid-cols-1 lg:gap-4">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="flex items-center gap-3 md:items-start"
              >
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white ring-1 ring-white/25"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-base font-semibold leading-snug text-white">
                    {step.title}
                  </h3>
                  <p className="mt-0.5 hidden text-sm leading-normal text-white/75 md:block">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Form */}
        <div className="p-5 md:p-7 lg:p-8">
          {form.isSuccess ? (
            <Success onReset={form.reset} />
          ) : (
            <form
              onSubmit={form.handleSubmit}
              noValidate
              className="grid gap-4 md:grid-cols-2"
            >
              {serviceOptions.length > 0 && (
                <fieldset className="md:col-span-2">
                  <legend className="mb-2 text-base font-medium leading-snug text-gray-800">
                    What services do you need?
                    <span className="font-normal text-gray-500"> (optional)</span>
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {serviceOptions.map((service) => {
                      const isSelected =
                        form.formData.selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => form.toggleService(service)}
                          className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition duration-300 md:px-4 md:text-base ${
                            isSelected
                              ? "border-primary bg-primary text-white"
                              : "border-gray-300 bg-white text-gray-700 hover:border-primary"
                          }`}
                        >
                          {isSelected && <FaCheck aria-hidden="true" size={13} />}
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}
              <Field
                form={form}
                name="name"
                label="Name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
              />
              <Field
                form={form}
                name="email"
                label="Email address"
                type="email"
                autoComplete="email"
                placeholder="Your email address"
              />
              <Field
                form={form}
                name="phone"
                label="Contact number"
                optional={!requirePhone}
                type="tel"
                autoComplete="tel"
                placeholder="Your contact number"
              />
              <Field
                form={form}
                name="companyName"
                label="Company"
                type="text"
                autoComplete="organization"
                placeholder="Your company name"
              />
              <Field
                form={form}
                name="description"
                label="Tell us about your project"
                as="textarea"
                rows={3}
                placeholder="What would you like to build or improve?"
                className="md:col-span-2"
              />

              {form.submitError && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-base leading-normal text-red-700 md:col-span-2"
                >
                  {form.submitError} You can also call us on{" "}
                  <a
                    href={telHref(phone)}
                    className="font-semibold underline"
                  >
                    {phone}
                  </a>
                  .
                </p>
              )}

              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={form.isLoading}
                  className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full min-[360px]:whitespace-nowrap bg-gradient-to-r from-primary to-secondary px-4 py-1 sm:gap-3 sm:px-6 text-lg font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-70 md:w-auto"
                >
                  {form.isLoading ? "Sending..." : button}
                  <FaArrowRight
                    aria-hidden="true"
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
};

export default EnquiryForm;
