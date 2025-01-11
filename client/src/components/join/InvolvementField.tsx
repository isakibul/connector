"use client";

import React, { useContext, useEffect, useRef } from "react";
import { ErrorMessage, Field, FormikErrors, FormikTouched, useFormikContext } from "formik";
import { MyContext } from "../../context/AppContext";

export interface JoinFormValues {
  email: string;
  firstName: string;
  lastName: string;
  mobileNumber: string;
  city: string;
  involvement: string;
  otherOptionInvolvement: string;
  specialties: string[];
  otherOptionSpecialty: string;
  referral: string;
}

interface InvolvementFieldProps {
  refs: Record<string, React.RefObject<HTMLDivElement | null>>;
  errors: FormikErrors<JoinFormValues>;
  touched: FormikTouched<JoinFormValues>;
}

const InvolvementField = ({
  refs,
  errors,
  touched,
}: InvolvementFieldProps): React.JSX.Element => {
  const { values, setFieldTouched } = useFormikContext<JoinFormValues>();
  const { setInvolvement, setOtherInvolvementText } = useContext(MyContext);
  const otherInputRef = useRef<HTMLInputElement | null>(null);

  const { involvement, otherOptionInvolvement } = values;

  useEffect(() => {
    setInvolvement(involvement);
    setOtherInvolvementText(
      involvement === "Other" ? otherOptionInvolvement : ""
    );

    if (involvement === "Other" && otherInputRef.current) {
      otherInputRef.current.focus();
    } else if (involvement !== "Other") {
      setFieldTouched("otherOptionInvolvement", false);
    }
  }, [
    involvement,
    otherOptionInvolvement,
    setInvolvement,
    setOtherInvolvementText,
    setFieldTouched,
  ]);

  return (
    <div className="involvement formComponent" ref={refs.involvement}>
      <label>
        What is your involvement in tech?
        <span className="star">*</span>
      </label>
      <div className="involvement-div">
        <div>
          <Field type="radio" name="involvement" value="Student" />
          Student
        </div>
        <div>
          <Field type="radio" name="involvement" value="Seeking employment" />
          Seeking employment
        </div>
        <div>
          <Field type="radio" name="involvement" value="Employed" />
          Employed
        </div>
        <div>
          <Field
            type="radio"
            name="involvement"
            value="Own a tech-based business"
          />
          Own a tech-based business
        </div>
        <div>
          <Field type="radio" name="involvement" value="Simply interested" />
          Simply interested
        </div>
        <div className="otherField" ref={refs.otherOptionInvolvement}>
          <Field type="radio" name="involvement" value="Other" />
          <span>Other:</span>
          <Field
            className="otherTextInput"
            type="text"
            placeholder="Your involvement"
            name="otherOptionInvolvement"
            innerRef={otherInputRef}
          />
        </div>

        <div
          className={`errorMsg ${
            errors.involvement && touched.involvement ? "visible" : ""
          } otherInputErrorField`}
        >
          <ErrorMessage name="involvement" component="div" />
        </div>
        <div
          className={`errorMsg ${
            errors.otherOptionInvolvement && touched.otherOptionInvolvement
              ? "visible"
              : ""
          } otherInputErrorField`}
        >
          <ErrorMessage name="otherOptionInvolvement" component="div" />
        </div>
        {involvement === "Other" && otherOptionInvolvement === "" && (
          <div className="otherInputErrorField">
            <span>Please provide a description for &apos;Other&apos;</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default InvolvementField;
