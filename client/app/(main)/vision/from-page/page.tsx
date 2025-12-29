"use client";

import React, { ChangeEvent, useContext, useRef, useState } from "react";
import "../../../../src/components/join/join.css";
import { ErrorMessage, Field, Form, Formik, FormikErrors } from "formik";
import * as Yup from "yup";
import DOMPurify from "dompurify";
import { HashLoader } from "react-spinners";
import { useRouter } from "next/navigation";
import api from "../../../../src/lib/api";
import { MyContext } from "../../../../src/context/AppContext";
import OtherCountryModal from "../../../../src/components/join/OtherCountryModal";
import InvolvementField, {
  JoinFormValues,
} from "../../../../src/components/join/InvolvementField";
import SpecialtyField from "../../../../src/components/join/SpecialtyField";

const initialFormValues: JoinFormValues = {
  email: "",
  firstName: "",
  lastName: "",
  mobileNumber: "",
  city: "",
  involvement: "",
  otherOptionInvolvement: "",
  specialties: [],
  otherOptionSpecialty: "",
  referral: "",
};

export default function FormPage(): React.JSX.Element {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);

  const { involvement, otherSpecialty, otherSpecialtyIncluded } =
    useContext(MyContext);

  const refs = {
    email: useRef<HTMLDivElement | null>(null),
    firstName: useRef<HTMLDivElement | null>(null),
    lastName: useRef<HTMLDivElement | null>(null),
    mobileNumber: useRef<HTMLDivElement | null>(null),
    city: useRef<HTMLDivElement | null>(null),
    involvement: useRef<HTMLDivElement | null>(null),
    otherOptionInvolvement: useRef<HTMLDivElement | null>(null),
    specialties: useRef<HTMLDivElement | null>(null),
    otherOptionSpecialty: useRef<HTMLDivElement | null>(null),
    referral: useRef<HTMLDivElement | null>(null),
  };

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .email("Invalid email")
      .max(254, "Email cannot exceed 254 characters")
      .required("This field is required"),
    firstName: Yup.string()
      .min(2, "First name must be at least 2 characters")
      .max(50, "First name cannot exceed 50 characters")
      .required("This field is required"),
    lastName: Yup.string()
      .min(2, "Last name must be at least 2 characters")
      .max(50, "Last name cannot exceed 50 characters")
      .required("This field is required"),
    mobileNumber: Yup.string()
      .matches(/^01[3-9]\d{8}$/, "Invalid mobile number")
      .required("Mobile number is required"),
    city: Yup.string()
      .min(2, "City name must be at least 2 characters")
      .max(20, "City name cannot exceed 20 characters")
      .required("This field is required"),
    involvement:
      involvement !== "Other"
        ? Yup.string().required("This field is required")
        : Yup.string(),
    otherOptionInvolvement:
      involvement === "Other"
        ? Yup.string()
            .max(255, "Description of 'Other' cannot exceed 255 characters")
            .required("Please provide a description")
        : Yup.string(),
    specialties: Yup.array()
      .of(Yup.string())
      .min(1, "This field is required")
      .required("This field is required"),
    otherOptionSpecialty: otherSpecialtyIncluded
      ? Yup.string()
          .max(255, "Description of 'Other' cannot exceed 255 characters")
          .required("Please provide a description")
      : Yup.string(),
    referral: Yup.string()
      .min(2, "Referral must be at least 2 characters")
      .max(255, "Referral cannot exceed 255 characters")
      .required("This field is required"),
  });

  const scrollHandler = (errors: FormikErrors<JoinFormValues>) => {
    const keys = Object.keys(errors) as Array<keyof typeof refs>;
    for (const key of keys) {
      if (refs[key]?.current) {
        refs[key].current?.scrollIntoView({
          block: "center",
          inline: "center",
        });
        break;
      }
    }
  };

  const handleMobileNumberChange = (
    event: ChangeEvent<HTMLInputElement>,
    setFieldValue: (field: string, value: string) => void
  ) => {
    const formattedValue = event.target.value.replace(/\D/g, "");
    setFieldValue("mobileNumber", formattedValue);
  };

  const handleSubmit = async (values: JoinFormValues) => {
    const finalInvolvement =
      values.involvement === "Other"
        ? values.otherOptionInvolvement
        : values.involvement;

    const finalSpecialties = values.specialties.filter((s) => s !== "Other");
    if (otherSpecialty) {
      finalSpecialties.push(otherSpecialty);
    }

    setIsLoading(true);
    const sanitizedFormData = {
      email: DOMPurify.sanitize(values.email),
      firstName: DOMPurify.sanitize(values.firstName),
      lastName: DOMPurify.sanitize(values.lastName),
      mobileNumber: DOMPurify.sanitize(values.mobileNumber),
      city: DOMPurify.sanitize(values.city),
      involvement: DOMPurify.sanitize(finalInvolvement),
      specialties: finalSpecialties.map((s) => DOMPurify.sanitize(s)),
      referral: DOMPurify.sanitize(values.referral),
    };

    try {
      await api.post("/api/applications", sanitizedFormData);
      router.push("/thank-you");
    } catch (error) {
      console.error("Failed to submit community application:", error);
      router.push("/error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="join-form-page flex justify-center font-rubik">
      {isLoading ? (
        <div className="spinner-container">
          <HashLoader size={50} color="#218391" loading={isLoading} />
        </div>
      ) : (
        <Formik
          initialValues={initialFormValues}
          validationSchema={validationSchema}
          validateOnChange
          validateOnBlur
          onSubmit={handleSubmit}
        >
          {({ errors, touched, setFieldValue, resetForm }) => (
            <Form>
              <div className="formContainer">
                <div className="nameField">
                  <div ref={refs.firstName}>
                    <label>
                      First Name<span className="star">*</span>
                    </label>
                    <Field
                      type="text"
                      name="firstName"
                      placeholder="Your first name"
                    />
                    <div
                      className={`errorMsg ${
                        errors.firstName && touched.firstName ? "visible" : ""
                      }`}
                    >
                      <ErrorMessage name="firstName" component="div" />
                    </div>
                  </div>

                  <div ref={refs.lastName}>
                    <label>
                      Last Name<span className="star">*</span>
                    </label>
                    <Field
                      type="text"
                      name="lastName"
                      placeholder="Your last name"
                    />
                    <div
                      className={`errorMsg ${
                        errors.lastName && touched.lastName ? "visible" : ""
                      }`}
                    >
                      <ErrorMessage name="lastName" component="div" />
                    </div>
                  </div>
                </div>

                <div ref={refs.email}>
                  <label>
                    Email<span className="star">*</span>
                  </label>
                  <br />
                  <Field
                    type="email"
                    name="email"
                    placeholder="Your email address"
                  />
                  <div
                    className={`errorMsg ${
                      errors.email && touched.email ? "visible" : ""
                    }`}
                  >
                    <ErrorMessage name="email" component="div" />
                  </div>
                </div>

                <div className="formComponent" ref={refs.mobileNumber}>
                  <label>
                    Mobile Number<span className="star">*</span>
                  </label>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <Field
                      type="text"
                      name="mobileNumber"
                      placeholder="01XXXXXXXXX"
                      onChange={(event: ChangeEvent<HTMLInputElement>) =>
                        handleMobileNumberChange(event, setFieldValue)
                      }
                    />
                  </div>
                  <div
                    className={`errorMsg ${
                      errors.mobileNumber && touched.mobileNumber
                        ? "visible"
                        : ""
                    }`}
                  >
                    <ErrorMessage
                      className="error"
                      name="mobileNumber"
                      component="div"
                    />
                  </div>
                </div>

                <div className="formComponent" ref={refs.city}>
                  <label>
                    City/Town<span className="star">*</span>
                  </label>
                  <br />
                  <Field type="text" name="city" placeholder="Your city" />
                  <div
                    className={`errorMsg ${
                      errors.city && touched.city ? "visible" : ""
                    }`}
                  >
                    <ErrorMessage name="city" component="div" />
                  </div>
                </div>

                <InvolvementField
                  refs={refs}
                  errors={errors}
                  touched={touched}
                />

                <SpecialtyField refs={refs} errors={errors} touched={touched} />

                <div className="formComponent" ref={refs.referral}>
                  <label>
                    Why you are interested to join PUB Connector?
                    <span className="star">*</span>
                  </label>
                  <br />
                  <Field
                    type="text"
                    placeholder="Your answer"
                    name="referral"
                  />
                  <div
                    className={`errorMsg ${
                      errors.referral && touched.referral ? "visible" : ""
                    }`}
                  >
                    <ErrorMessage name="referral" component="div" />
                  </div>
                </div>

                <div className="button-div formComponent">
                  <button
                    type="submit"
                    onClick={() => scrollHandler(errors)}
                  >
                    Submit
                  </button>
                  <button
                    className="formClearButton"
                    type="button"
                    onClick={() => {
                      resetForm();
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    Clear Form
                  </button>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      )}
      <OtherCountryModal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
      />
    </div>
  );
}
