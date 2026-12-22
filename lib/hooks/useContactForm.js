"use client";

import { useState } from "react";
import * as yup from "yup";

const EMPTY_FORM = {
  selectedServices: [],
  name: "",
  companyName: "",
  email: "",
  phone: "",
  description: "",
};

const contactSchema = yup.object().shape({
  selectedServices: yup.array(),
  name: yup
    .string()
    .trim()
    .required("Name is required")
    .matches(/\p{L}/u, "Name must contain at least one letter")
    // Any language, so José, O’Brien and J. Smith all pass
    .matches(
      /^[\p{L}\p{M}\s.'’-]+$/u,
      "Name can only contain letters, spaces, full stops, hyphens and apostrophes",
    ),
  companyName: yup.string().trim().required("Company name is required"),
  email: yup
    .string()
    .trim()
    .required("Email is required")
    .email("Invalid email address"),
  phone: yup.string().trim(),
  description: yup
    .string()
    .trim()
    .required("Please tell us about your project")
    .test(
      "not-only-whitespace",
      "Please tell us about your project",
      (val) => val && val.trim().length > 0,
    ),
});

const phoneRequiredSchema = contactSchema.shape({
  phone: yup
    .string()
    .trim()
    .required("Contact number is required")
    .test(
      "enough-digits",
      "Please enter a valid contact number",
      (val) => (val || "").replace(/\D/g, "").length >= 8,
    ),
});

// State, validation and sending for the enquiry forms (contact page and homepage).
// Both send to /api/contact. The phone is optional unless requirePhone is set.
export default function useContactForm({ requirePhone = false } = {}) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    let value = e.target.value;

    // Email: strip all whitespace (emails never have spaces)
    if (e.target.name === "email") {
      value = value.replace(/\s/g, "");
    } else if (e.target.name === "phone") {
      // Allow only digits, spaces, +, -, and parentheses for phone
      value = value.replace(/[^\d\s+\-()]/g, "");
    } else {
      // Prevent leading whitespace on other fields
      value = value.replace(/^\s+/, "");

      // Collapse multiple consecutive spaces into one (except for description)
      if (e.target.name !== "description") {
        value = value.replace(/\s{2,}/g, " ");
      }
    }

    setFormData({ ...formData, [e.target.name]: value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const toggleService = (service) => {
    setFormData((prev) => {
      const selected = prev.selectedServices.includes(service)
        ? prev.selectedServices.filter((s) => s !== service)
        : [...prev.selectedServices, service];
      return { ...prev, selectedServices: selected };
    });
    if (errors.selectedServices) {
      setErrors((prev) => ({ ...prev, selectedServices: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setErrors({});
    setIsSuccess(false);
    setSubmitError("");

    try {
      await (requirePhone ? phoneRequiredSchema : contactSchema).validate(formData, { abortEarly: false });
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        const fieldErrors = {};
        err.inner.forEach((error) => {
          if (error.path && !fieldErrors[error.path]) {
            fieldErrors[error.path] = error.message;
          }
        });
        setErrors(fieldErrors);
        // Take the visitor to the first field that needs fixing
        [...form.elements].find((field) => fieldErrors[field.name])?.focus();
      }
      return;
    }

    // Validation passed — send to API
    setIsLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setSubmitError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setIsSuccess(true);
    } catch (err) {
      setSubmitError(
        "Failed to send message. Please check your connection and try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setIsSuccess(false);
    setFormData(EMPTY_FORM);
  };

  return {
    formData,
    errors,
    isSuccess,
    isLoading,
    submitError,
    handleChange,
    toggleService,
    handleSubmit,
    reset,
  };
}
