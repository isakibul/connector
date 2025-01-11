"use client";

import React, { useContext, useEffect, useRef } from "react";
import { ErrorMessage, Field, FormikErrors, FormikTouched, useFormikContext } from "formik";
import { MyContext } from "../../context/AppContext";
import { JoinFormValues } from "./InvolvementField";

interface SpecialtyFieldProps {
  refs: Record<string, React.RefObject<HTMLDivElement | null>>;
  errors: FormikErrors<JoinFormValues>;
  touched: FormikTouched<JoinFormValues>;
}

const SPECIALTY_OPTIONS = [
  "Software Engineering",
  "Data Science",
  "Data Engineering",
  "Artificial Intelligence",
  "Machine Learning (Deep Learning, NLP, Neural Networks...)",
  "Technical Art (Animation, Design, 3D, VFX...)",
  "Hardware Engineering",
  "Data Analytics",
  "UI/UX",
  "Product Management",
];

const SpecialtyField = ({
  refs,
  errors,
  touched,
}: SpecialtyFieldProps): React.JSX.Element => {
  const { values, setFieldTouched } = useFormikContext<JoinFormValues>();
  const { specialties, otherOptionSpecialty } = values;
  const { setOtherSpecialty, setOtherSpecialtyIncluded } =
    useContext(MyContext);

  const otherSpecialtyRef = useRef<HTMLInputElement | null>(null);
  const includesOtherSpecialty = specialties.includes("Other");

  useEffect(() => {
    setOtherSpecialtyIncluded(includesOtherSpecialty);
    if (includesOtherSpecialty && otherSpecialtyRef.current) {
      otherSpecialtyRef.current.focus();
      setOtherSpecialty(otherOptionSpecialty);
    } else if (!includesOtherSpecialty) {
      setFieldTouched("otherOptionSpecialty", false);
    }
  }, [
    includesOtherSpecialty,
    otherOptionSpecialty,
    setOtherSpecialty,
    setOtherSpecialtyIncluded,
    setFieldTouched,
  ]);

  return (
    <div className="formComponent" ref={refs.specialties}>
      <label>
        What&apos;s your tech specialty/interest?
        <span className="star">*</span>
        <br />
        <span style={{ fontSize: "14px", color: "#1c1c1c" }}>
          You can choose more than one
        </span>
      </label>
      <div className="interest-div">
        {SPECIALTY_OPTIONS.map((option) => (
          <div key={option}>
            <Field type="checkbox" name="specialties" value={option} />
            {option}
          </div>
        ))}
        <div className="otherField">
          <Field type="checkbox" name="specialties" value="Other" />
          <span>Other:</span>
          <Field
            className="otherTextInput"
            type="text"
            placeholder="Your specialty"
            name="otherOptionSpecialty"
            innerRef={otherSpecialtyRef}
          />
        </div>

        <div
          className={`errorMsg ${
            errors.specialties && touched.specialties ? "visible" : ""
          } otherInputErrorField`}
        >
          <ErrorMessage name="specialties" component="div" />
        </div>
        <div
          className={`errorMsg ${
            !errors.specialties &&
            errors.otherOptionSpecialty &&
            touched.otherOptionSpecialty
              ? "visible"
              : ""
          } otherInputErrorField`}
        >
          <ErrorMessage name="otherOptionSpecialty" component="div" />
        </div>
        {includesOtherSpecialty && otherOptionSpecialty === "" && (
          <div className="otherInputErrorField">
            <span>Please provide a description for &apos;Other&apos;</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpecialtyField;
